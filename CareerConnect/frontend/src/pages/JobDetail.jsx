import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobsApi, applicationsApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    jobsApi.detail(id).then(setJob).catch(console.error);
  }, [id]);

  // Check if already applied
  useEffect(() => {
    if (user?.role === 'student') {
      applicationsApi.myApplications().then((apps) => {
        if (apps.some(a => a.jobId === id)) setAlreadyApplied(true);
      }).catch(console.error);
    }
  }, [id, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!user || user.role !== 'student') {
      navigate('/login');
      return;
    }
    if (!resume) {
      return setError('Please upload your resume');
    }

    setApplying(true);
    try {
      await applicationsApi.apply(id, { coverLetter, resume });
      setSuccess('Application submitted successfully!');
      setAlreadyApplied(true);
      setCoverLetter('');
      setResume(null);
    } catch (err) {
      setError(err.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  if (!job) return <div className="max-w-4xl mx-auto px-4 py-12 text-center"><p>Loading...</p></div>;

  const deadlinePassed = job.deadline && new Date(job.deadline) < new Date();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="text-primary hover:underline mb-6 inline-block">&larr; Back</button>

      <div className="bg-card rounded-xl border border-border shadow-sm p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${job.type === 'internship' ? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'}`}>
              {job.type}
            </span>
            <h1 className="text-3xl font-heading font-bold text-foreground">{job.title}</h1>
            <p className="text-xl text-muted-foreground mt-2">{job.company}</p>
          </div>
          {job.salary && (
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">${job.salary.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">{job.type === 'internship' ? '/month' : '/year'}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-6 mb-8 text-sm text-muted-foreground">
          <span>{job.location}</span>
          <span>{job.remote ? 'Remote' : 'On-site'}</span>
          {job.deadline && (
            <span className={deadlinePassed ? 'text-destructive' : ''}>
              Deadline: {new Date(job.deadline).toLocaleDateString()}
            </span>
          )}
        </div>

        <div className="prose prose-slate max-w-none mb-8">
          <h2 className="text-xl font-heading font-semibold mb-4">About the Role</h2>
          <p className="text-foreground">{job.description}</p>
        </div>

        {job.requirements?.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-heading font-semibold mb-4">Requirements</h2>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
            </ul>
          </div>
        )}

        {job.skills?.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-heading font-semibold mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Application Form */}
      {user?.role === 'student' && !alreadyApplied && !deadlinePassed && (
        <div className="bg-card rounded-xl border border-border shadow-sm p-8 mt-8">
          <h2 className="text-2xl font-heading font-semibold mb-6">Apply for this Position</h2>

          {error && <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg mb-4">{error}</div>}
          {success && <div className="bg-accent/10 text-accent px-4 py-3 rounded-lg mb-4">{success}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Upload Resume <span className="text-destructive">*</span></label>
              <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResume(e.target.files[0])}
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
              <p className="text-sm text-muted-foreground mt-1">PDF or DOCX, max 5MB</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Cover Letter</label>
              <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} rows="4"
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                placeholder="Tell us why you're a great fit..." />
            </div>

            <button type="submit" disabled={applying}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
              {applying ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      )}

      {alreadyApplied && (
        <div className="bg-accent/10 border border-accent/30 rounded-xl p-6 mt-8 text-center">
          <p className="text-accent font-semibold">You have already applied to this position!</p>
        </div>
      )}

      {deadlinePassed && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-6 mt-8 text-center">
          <p className="text-destructive font-semibold">The application deadline for this position has passed.</p>
        </div>
      )}
    </div>
  );
}
