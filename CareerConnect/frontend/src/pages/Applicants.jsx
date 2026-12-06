import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { applicationsApi, jobsApi } from '../services/api';

const STATUS_OPTIONS = ['applied', 'under_review', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'];

export default function Applicants() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([jobsApi.detail(jobId), applicationsApi.jobApplicants(jobId)])
      .then(([j, apps]) => { setJob(j); setApplicants(apps); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [jobId]);

  const handleStatusChange = async (appId, status) => {
    try {
      const updated = await applicationsApi.updateStatus(appId, status);
      setApplicants(applicants.map(a => a.id === appId ? { ...a, status } : a));
      // Show notification placeholder - in production would trigger email/in-app notification
      console.log(`Application ${status}: User was notified of status change`);
    } catch (err) {
      alert(err.message || 'Failed to update status');
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-12 text-center"><p>Loading...</p></div>;
  if (!job) return <div className="max-w-7xl mx-auto px-4 py-12 text-center"><p>Job not found</p><button onClick={() => navigate(-1)} className="text-primary mt-4">Go back</button></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate('/recruiter/dashboard')} className="text-primary hover:underline mb-6 inline-block">&larr; Back to Dashboard</button>
      
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">{job.title}</h1>
        <p className="text-muted-foreground">{applicants.length} applicants</p>
      </div>

      {applicants.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-12 text-center">
          <p className="text-muted-foreground text-lg">No applicants for this position yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applicants.map((applicant) => (
            <ApplicantCard key={applicant.id} applicant={applicant} onStatusChange={(status) => handleStatusChange(applicant.id, status)} />
          ))}
        </div>
      )}
    </div>
  );
}

function ApplicantCard({ applicant, onStatusChange }) {
  const user = applicant.user || {};
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-semibold text-foreground text-lg">{user.name || 'Anonymous'}</h3>
            <p className="text-muted-foreground text-sm">{user.email || 'N/A'}</p>
            <p className="text-sm text-muted-foreground mt-1">Applied {new Date(applicant.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="flex items-center gap-4">
            <select 
              value={applicant.status} 
              onChange={(e) => onStatusChange(e.target.value)}
              className="px-4 py-2 rounded-lg border border-border bg-white text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              {STATUS_OPTIONS.map(status => (
                <option key={status} value={status}>{status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Resume download */}
        {applicant.resumePath && (
          <div className="mt-4">
            <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5001'}${applicant.resumePath}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary-dark text-sm font-medium">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Download Resume
            </a>
          </div>
        )}

        {/* Cover letter toggle */}
        {applicant.coverLetter && (
          <div className="mt-4">
            <button onClick={() => setExpanded(!expanded)} className="text-sm text-primary hover:underline">
              {expanded ? 'Hide cover letter' : 'View cover letter'}
            </button>
            {expanded && (
              <div className="mt-2 p-4 bg-background rounded-lg text-sm text-foreground whitespace-pre-wrap">
                {applicant.coverLetter}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
