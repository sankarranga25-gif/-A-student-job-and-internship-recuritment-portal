import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../services/api';

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobsApi.list().then((data) => setJobs(data.jobs)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    try {
      await jobsApi.delete(id);
      setJobs(jobs.filter(j => j.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete');
    }
  };

  const handleToggleStatus = async (job) => {
    try {
      const updated = await jobsApi.update(job.id, { active: !job.active });
      setJobs(jobs.map(j => j.id === job.id ? updated : j));
    } catch (err) {
      alert(err.message || 'Failed to update');
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-12 text-center"><p>Loading...</p></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Manage Jobs</h1>

      {jobs.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-xl border border-border">
          <p className="text-muted-foreground">No jobs posted yet.</p>
          <Link to="/recruiter/post-job" className="text-primary hover:underline mt-2 inline-block">Post your first job</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} onToggle={() => handleToggleStatus(job)} onDelete={() => handleDelete(job.id)} />
          ))}
        </div>
      )}
    </div>
  );
}

function JobCard({ job, onToggle, onDelete }) {
  return (
    <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${job.type === 'internship' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
            {job.type}
          </span>
          <h3 className="font-heading font-semibold text-foreground text-lg">{job.title}</h3>
          <p className="text-muted-foreground text-sm">{job.company}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${job.active !== false ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'}`}>
          {job.active !== false ? 'Active' : 'Closed'}
        </span>
      </div>

      <div className="space-y-2 text-sm text-muted-foreground mb-6">
        <p>{job.location}</p>
        <p>{job.salary ? `$${job.salary.toLocaleString()} ${job.type === 'internship' ? '/month' : '/year'}` : 'Salary not specified'}</p>
        {job.deadline && <p>Deadline: {new Date(job.deadline).toLocaleDateString()}</p>}
      </div>

      <div className="flex gap-2 pt-4 border-t border-border">
        <Link to={`/recruiter/applicants/${job.id}`} className="flex-1 text-center px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-medium transition-colors">
          View Applicants
        </Link>
        <button onClick={onToggle} className="px-4 py-2 bg-muted hover:bg-border text-foreground rounded-lg text-sm font-medium transition-colors">
          {job.active !== false ? 'Close' : 'Activate'}
        </button>
        <button onClick={onDelete} className="px-4 py-2 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg text-sm font-medium transition-colors">
          Delete
        </button>
      </div>
    </div>
  );
}
