const express = require('express');
const { body, validationResult } = require('express-validator');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/jobs
// @desc    Get all jobs
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id })
      .sort({ createdAt: -1 })
      .populate('postedBy', 'name email');
    
    res.json(jobs);
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ message: 'Server error while fetching jobs' });
  }
});

// @route   POST /api/jobs
// @desc    Create a new job
// @access  Private
router.post('/', [
  auth,
  body('title').trim().isLength({ min: 1, max: 100 }).withMessage('Job title is required and must be less than 100 characters'),
  body('description').trim().isLength({ min: 1, max: 1000 }).withMessage('Job description is required and must be less than 1000 characters'),
  body('company').trim().isLength({ min: 1, max: 50 }).withMessage('Company name is required and must be less than 50 characters'),
  body('lastDate').isISO8601().withMessage('Please provide a valid date')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { title, description, company, lastDate } = req.body;

    // Check if lastDate is in the future
    if (new Date(lastDate) <= new Date()) {
      return res.status(400).json({ message: 'Last date must be in the future' });
    }

    const job = new Job({
      title,
      description,
      company,
      lastDate,
      postedBy: req.user._id
    });

    await job.save();
    await job.populate('postedBy', 'name email');

    res.status(201).json({
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ message: 'Server error while creating job' });
  }
});

// @route   PUT /api/jobs/:id
// @desc    Update a job
// @access  Private
router.put('/:id', [
  auth,
  body('title').optional().trim().isLength({ min: 1, max: 100 }).withMessage('Job title must be less than 100 characters'),
  body('description').optional().trim().isLength({ min: 1, max: 1000 }).withMessage('Job description must be less than 1000 characters'),
  body('company').optional().trim().isLength({ min: 1, max: 50 }).withMessage('Company name must be less than 50 characters'),
  body('lastDate').optional().isISO8601().withMessage('Please provide a valid date')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const job = await Job.findOne({ _id: req.params.id, postedBy: req.user._id });
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found or unauthorized' });
    }

    const { title, description, company, lastDate } = req.body;

    // Check if lastDate is in the future (if provided)
    if (lastDate && new Date(lastDate) <= new Date()) {
      return res.status(400).json({ message: 'Last date must be in the future' });
    }

    // Update fields
    if (title) job.title = title;
    if (description) job.description = description;
    if (company) job.company = company;
    if (lastDate) job.lastDate = lastDate;

    await job.save();
    await job.populate('postedBy', 'name email');

    res.json({
      message: 'Job updated successfully',
      job
    });
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({ message: 'Server error while updating job' });
  }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete a job
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, postedBy: req.user._id });
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found or unauthorized' });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Delete job error:', error);
    res.status(500).json({ message: 'Server error while deleting job' });
  }
});

// @route   GET /api/jobs/analytics
// @desc    Get job analytics data
// @access  Private
router.get('/analytics', auth, async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments({ postedBy: req.user._id });
    const activeJobs = await Job.countDocuments({ 
      postedBy: req.user._id, 
      status: 'active' 
    });
    const expiredJobs = await Job.countDocuments({ 
      postedBy: req.user._id, 
      status: 'expired' 
    });

    // Get jobs by company
    const jobsByCompany = await Job.aggregate([
      { $match: { postedBy: req.user._id } },
      { $group: { _id: '$company', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    // Get jobs by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const jobsByMonth = await Job.aggregate([
      { 
        $match: { 
          postedBy: req.user._id,
          createdAt: { $gte: sixMonthsAgo }
        } 
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      totalJobs,
      activeJobs,
      expiredJobs,
      jobsByCompany,
      jobsByMonth
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ message: 'Server error while fetching analytics' });
  }
});

module.exports = router;
