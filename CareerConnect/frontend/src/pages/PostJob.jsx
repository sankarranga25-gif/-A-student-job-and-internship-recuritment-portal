import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobsApi } from '../services/api';

export default function PostJob() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', company: '', location: '', type: 'job', description: '', requirements: '', skills: '', salary: '', deadline: '', remote: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const payload = {
      ...formData,
      skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      requirements: formData.requirements ? formData.requirements.split(',').map(s => s.trim()).filter(Boolean) : [],
      salary: formData.salary ? parseInt(formData.salary) : null,
    };

    try {
      await jobsApi.create(payload);
      navigate('/recruiter/dashboard');
    } catch (err) {
      setError(err.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Post a New Job</h1>

      <div className="bg-card p-8 rounded-xl border border-border shadow-sm">
        {error && <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Job Title <span className="text-destructive">*</span></label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="e.g., Frontend Developer" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Company <span className="text-destructive">*</span></label>
              <input type="text" name="company" value={formData.company} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="e.g., TechCorp Inc." />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="e.g., San Francisco, CA" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type</label>
              <select name="type" value={formData.type} onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                <option value="job">Full-time Job</option>
                <option value="internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Salary ({formData.type === 'internship' ? '/month' : '/year'})</label>
              <input type="number" name="salary" value={formData.salary} onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="e.g., 85000" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input type="checkbox" id="remote" name="remote" checked={formData.remote} onChange={(e) => setFormData({ ...formData, remote: e.target.checked })}
              className="w-5 h-5 rounded border-border" />
            <label htmlFor="remote" className="text-sm font-medium text-foreground">Remote Position</label>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Description <span className="text-destructive">*</span></label>
            <textarea name="description" value={formData.description} onChange={handleChange} required rows="4"
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
              placeholder="Describe the role and responsibilities..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Requirements (comma-separated)</label>
            <input type="text" name="requirements" value={formData.requirements} onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder="e.g., React, TypeScript, 3+ years experience" />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Skills (comma-separated)</label>
            <input type="text" name="skills" value={formData.skills} onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              placeholder="e.g., React, Node.js, MongoDB" />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Application Deadline</label>
            <input type="date" name="deadline" value={formData.deadline} onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
            {loading ? 'Posting...' : 'Post Job'}
          </button>
        </form>
      </div>
    </div>
  );
}
