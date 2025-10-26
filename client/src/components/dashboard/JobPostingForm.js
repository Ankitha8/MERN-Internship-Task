import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const JobPostingForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: '',
    lastDate: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('/api/jobs', formData);
      toast.success('Job posted successfully!');
      setFormData({
        title: '',
        description: '',
        company: '',
        lastDate: ''
      });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to post job';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Post a New Job</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Job Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              className="input-field"
              placeholder="e.g., Senior React Developer"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              id="company"
              name="company"
              required
              className="input-field"
              placeholder="e.g., Tech Corp"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="lastDate" className="block text-sm font-medium text-gray-700 mb-2">
              Last Date for Application *
            </label>
            <input
              type="date"
              id="lastDate"
              name="lastDate"
              required
              className="input-field"
              value={formData.lastDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Job Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={6}
              className="input-field resize-none"
              placeholder="Describe the job requirements, responsibilities, and qualifications..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Posting Job...' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobPostingForm;
