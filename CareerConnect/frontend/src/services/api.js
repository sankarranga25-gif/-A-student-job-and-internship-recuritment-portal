const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

function getHeaders(isFormData = false) {
  const headers = {};
  const token = localStorage.getItem('careerconnect_token');
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (!isFormData) headers['Content-Type'] = 'application/json';
  return headers;
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      ...getHeaders(options.body instanceof FormData),
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.error || `Request failed: ${res.status}`);
  }
  return data;
}

// Auth
export const authApi = {
  register: (data) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => request('/api/auth/me'),
};

// Jobs
export const jobsApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/jobs${qs ? `?${qs}` : ''}`);
  },
  detail: (id) => request(`/api/jobs/${id}`),
  create: (data) => request('/api/jobs', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/api/jobs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/jobs/${id}`, { method: 'DELETE' }),
};

// Applications
export const applicationsApi = {
  apply: (jobId, data) => {
    const fd = new FormData();
    fd.append('jobId', jobId);
    if (data.coverLetter) fd.append('coverLetter', data.coverLetter);
    if (data.resume) fd.append('resume', data.resume);
    return request('/api/applications', { method: 'POST', body: fd });
  },
  myApplications: () => request('/api/applications/my'),
  jobApplicants: (jobId) => request(`/api/applications/job/${jobId}`),
  updateStatus: (id, status) => request(`/api/applications/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
};
