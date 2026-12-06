import { useState, useEffect } from 'react';
import { applicationsApi } from '../services/api';

const STATUS_ORDER = ['applied', 'under_review', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'];
const STATUS_LABELS = {
  applied: 'Applied',
  under_review: 'Under Review',
  shortlisted: 'Shortlisted',
  interview_scheduled: 'Interview Scheduled',
  selected: 'Selected',
  rejected: 'Rejected',
};

const STATUS_STEPS = {
  applied: 'bg-blue-500',
  under_review: 'bg-yellow-500',
  shortlisted: 'bg-purple-500',
  interview_scheduled: 'bg-green-500',
  selected: 'bg-emerald-500',
  rejected: 'bg-red-500',
};

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationsApi.myApplications().then(setApplications).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-12 text-center"><p>Loading...</p></div>;

  if (applications.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-heading font-bold text-foreground mb-4">My Applications</h1>
        <p className="text-muted-foreground">You haven't applied to any jobs yet.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">My Applications</h1>

      <div className="space-y-6">
        {applications.map((app) => (
          <ApplicationCard key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
}

function ApplicationCard({ app }) {
  const job = app.job;
  if (!job) return null;
  
  const currentStatusIdx = STATUS_ORDER.indexOf(app.status);

  return (
    <div className="bg-card rounded-xl border border-border shadow-sm p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-semibold text-foreground text-lg">{job.title}</h3>
          <p className="text-muted-foreground">{job.company}</p>
          <p className="text-sm text-muted-foreground mt-1">Applied on {new Date(app.createdAt).toLocaleDateString()}</p>
        </div>
        <StatusBadge status={app.status} />
      </div>

      {/* Timeline */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          {STATUS_ORDER.map((status, idx) => {
            const isCompleted = idx <= currentStatusIdx;
            const isCurrent = idx === currentStatusIdx;
            return (
              <div key={status} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold transition-all ${isCompleted ? STATUS_STEPS[status] : 'bg-gray-200'}`}>
                  {isCompleted ? '✓' : idx + 1}
                </div>
                <span className={`text-xs mt-2 text-center ${isCurrent ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                  {STATUS_LABELS[status]}
                </span>
                {idx < STATUS_ORDER.length - 1 && <div className={`w-12 h-0.5 mt-1 ${idx < currentStatusIdx ? 'bg-green-500' : 'bg-gray-200'}`} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const labels = STATUS_LABELS;
  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${{
      applied: 'bg-blue-100 text-blue-800',
      under_review: 'bg-yellow-100 text-yellow-800',
      shortlisted: 'bg-purple-100 text-purple-800',
      interview_scheduled: 'bg-green-100 text-green-800',
      selected: 'bg-emerald-100 text-emerald-800',
      rejected: 'bg-red-100 text-red-800',
    }[status]}`}>
      {labels[status]}
    </span>
  );
}
