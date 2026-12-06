import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../services/api';

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobsApi.list().then((data) => setJobs(data.jobs)).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">Recruiter Dashboard</h1>
        <Link to="/recruiter/post-job" className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors">
          + Post New Job
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: 'Total Posted', value: jobs.length, color: 'text-primary' },
          { label: 'Active Jobs', value: jobs.filter(j => j.active !== false).length, color: 'text-accent' },
          { label: 'Closed Jobs', value: jobs.filter(j => j.active === false).length, color: 'text-muted-foreground' },
        ].map((stat, i) => (
          <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* My Jobs */}
      <div>
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-6">My Posted Jobs</h2>
        
        {loading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-xl border border-border">
            <p className="text-muted-foreground">No jobs posted yet.</p>
            <Link to="/recruiter/post-job" className="text-primary hover:underline mt-2 inline-block">Post your first job</Link>
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Title</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Type</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Status</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {jobs.map((job) => (
                  <tr key={job.id} className="hover:bg-background/50">
                    <td className="px-6 py-4 font-medium text-foreground">{job.title}</td>
                    <td className="px-6 py-4 text-muted-foreground capitalize">{job.type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${job.active !== false ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'}`}>
                        {job.active !== false ? 'Active' : 'Closed'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Link to={`/recruiter/applicants/${job.id}`} className="text-primary hover:underline text-sm">View Applicants</Link>
                        <Link to={`/recruiter/manage-jobs`} className="text-muted-foreground hover:text-foreground text-sm">Edit</Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
