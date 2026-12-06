import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../services/api';

const STATUS_COLORS = {
  applied: 'bg-blue-100 text-blue-800',
  under_review: 'bg-yellow-100 text-yellow-800',
  shortlisted: 'bg-purple-100 text-purple-800',
  interview_scheduled: 'bg-green-100 text-green-800',
  selected: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
};

export default function StudentDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobsApi.list({ limit: 6 }).then((data) => setJobs(data.jobs)).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Welcome Back!</h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: 'Jobs Available', value: '150+', color: 'text-primary' },
          { label: 'Companies', value: '50+', color: 'text-secondary' },
          { label: 'Internships', value: '80+', color: 'text-accent' },
        ].map((stat, i) => (
          <div key={i} className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Featured Jobs */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-heading font-bold text-foreground">Featured Opportunities</h2>
          <Link to="/jobs" className="text-primary hover:text-primary-dark font-medium">View All →</Link>
        </div>

        {loading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 text-white text-center">
        <h2 className="text-2xl font-heading font-bold mb-4">Ready to Take the Next Step?</h2>
        <p className="mb-6 opacity-90">Browse through our complete job listings and find your perfect match.</p>
        <Link to="/jobs" className="inline-block bg-white text-primary hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors">
          Browse All Jobs
        </Link>
      </div>
    </div>
  );
}

function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="block bg-card p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${job.type === 'internship' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
          {job.type}
        </span>
        {job.remote && <span className="text-xs text-muted-foreground flex items-center gap-1"><span className="w-2 h-2 bg-accent rounded-full"></span>Remote</span>}
      </div>
      <h3 className="font-heading font-semibold text-foreground text-lg mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
      <p className="text-muted-foreground text-sm mb-4">{job.company}</p>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>{job.location}</span>
        {job.salary && <span className="font-semibold text-foreground">${job.salary}{job.type === 'internship' ? '/mo' : '/yr'}</span>}
      </div>
    </Link>
  );
}
