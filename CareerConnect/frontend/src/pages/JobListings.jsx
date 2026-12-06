import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../services/api';

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  
  // Filters
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [remote, setRemote] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 12, search, type, location, remote: remote ? 'true' : '', sort: sortBy };
    jobsApi.list(params).then((data) => {
      setJobs(data.jobs);
      setTotal(data.total);
    }).catch(console.error).finally(() => setLoading(false));
  }, [page, search, type, location, remote, sortBy]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Job Listings</h1>

      {/* Search & Filters */}
      <div className="bg-card p-6 rounded-xl border border-border shadow-sm mb-8">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          />
          <select value={type} onChange={(e) => setType(e.target.value)}
            className="px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
            <option value="">All Types</option>
            <option value="internship">Internship</option>
            <option value="job">Full-time Job</option>
          </select>
          <input
            type="text"
            placeholder="Location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          />
          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors">
              Search
            </button>
            <label className="flex items-center gap-2 px-4 py-3 bg-muted rounded-lg cursor-pointer whitespace-nowrap">
              <input type="checkbox" checked={remote} onChange={(e) => setRemote(e.target.checked)} className="rounded" />
              Remote Only
            </label>
          </div>
        </form>
        <div className="mt-4 flex justify-end">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-white text-sm">
            <option value="newest">Newest First</option>
            <option value="salary-desc">Salary: High to Low</option>
            <option value="salary-asc">Salary: Low to High</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <p className="text-muted-foreground text-center py-12">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No jobs found matching your criteria.</p>
          <Link to="/jobs" className="text-primary hover:underline mt-2 inline-block">Clear filters</Link>
        </div>
      ) : (
        <>
          <p className="text-muted-foreground mb-6">{total} jobs found</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}
              className="px-4 py-2 rounded-lg border border-border disabled:opacity-50 hover:bg-muted transition-colors">
              Previous
            </button>
            <span className="px-4 py-2 text-muted-foreground">Page {page}</span>
            <button disabled={page >= Math.ceil(total / 12)} onClick={() => setPage(p => p + 1)}
              className="px-4 py-2 rounded-lg border border-border disabled:opacity-50 hover:bg-muted transition-colors">
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function JobCard({ job }) {
  const deadlinePassed = job.deadline && new Date(job.deadline) < new Date();
  return (
    <Link to={`/jobs/${job.id}`} className="block bg-card p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-all group">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${job.type === 'internship' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
          {job.type}
        </span>
        {deadlinePassed && <span className="text-xs text-destructive font-medium">Deadline passed</span>}
      </div>
      <h3 className="font-heading font-semibold text-foreground text-lg mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
      <p className="text-muted-foreground text-sm mb-4">{job.company}</p>
      <div className="space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><span className="w-4 h-4 text-primary">📍</span>{job.location}</p>
        <p className="flex items-center gap-2"><span className="w-4 h-4 text-primary">💰</span>{job.salary ? `$${job.salary.toLocaleString()}` : 'Negotiable'}</p>
        <p className="flex items-center gap-2"><span className="w-4 h-4 text-primary">{'🏠'}</span>{job.remote ? 'Remote' : 'On-site'}</p>
      </div>
      {job.skills?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {job.skills.slice(0, 3).map((skill, i) => (
            <span key={i} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">{skill}</span>
          ))}
        </div>
      )}
    </Link>
  );
}
