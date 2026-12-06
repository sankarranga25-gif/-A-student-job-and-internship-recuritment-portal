import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, login } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) setFormData({ name: user.name || '', email: user.email || '' });
  }, [user]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    
    // TODO: Call update profile API when implemented
    setTimeout(() => {
      setMessage('Profile updated successfully!');
      setSaving(false);
    }, 500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">My Profile</h1>

      {message && <div className="bg-accent/10 text-accent px-4 py-3 rounded-lg mb-6">{message}</div>}

      <div className="bg-card p-8 rounded-xl border border-border shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Full Name</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} disabled
              className="w-full px-4 py-3 rounded-lg border border-border bg-muted cursor-not-allowed" />
            <p className="text-sm text-muted-foreground mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Role</label>
            <input type="text" value={user?.role === 'student' ? 'Student' : 'Recruiter'} disabled
              className="w-full px-4 py-3 rounded-lg border border-border bg-muted cursor-not-allowed capitalize" />
          </div>

          <button type="submit" disabled={saving}
            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
