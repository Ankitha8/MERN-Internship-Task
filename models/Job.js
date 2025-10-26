const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: [100, 'Job title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
    trim: true,
    maxlength: [1000, 'Job description cannot be more than 1000 characters']
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [50, 'Company name cannot be more than 50 characters']
  },
  lastDate: {
    type: Date,
    required: [true, 'Last date for application is required'],
    validate: {
      validator: function(value) {
        return value > new Date();
      },
      message: 'Last date must be in the future'
    }
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'closed'],
    default: 'active'
  }
}, {
  timestamps: true
});

// Update status based on lastDate
jobSchema.pre('save', function(next) {
  if (this.lastDate < new Date()) {
    this.status = 'expired';
  }
  next();
});

module.exports = mongoose.model('Job', jobSchema);
