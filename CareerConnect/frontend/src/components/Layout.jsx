import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-heading font-bold text-primary">Career</span>
              <span className="text-2xl font-heading font-bold text-secondary">Connect</span>
            </Link>

            <nav className="flex items-center gap-4">
              {user ? (
                <>
                  <Link
                    to="/jobs"
                    className="text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Browse Jobs
                  </Link>
                  {user.role === 'student' && (
                    <Link
                      to="/applications"
                      className="text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium"
                    >
                      My Applications
                    </Link>
                  )}
                  {user.role === 'recruiter' && (
                    <Link
                      to="/recruiter/dashboard"
                      className="text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium"
                    >
                      Dashboard
                    </Link>
                  )}
                  <Link
                    to="/profile"
                    className="text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Profile
                  </Link>
                  <span className="text-muted-foreground text-sm">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="bg-destructive hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-foreground hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Register
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">CareerConnect</h3>
              <p className="text-muted-foreground text-sm">
                Connecting students with their dream opportunities. Find internships and jobs that match your skills.
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/jobs" className="hover:text-primary transition-colors">Browse Jobs</Link></li>
                <li><Link to="/register" className="hover:text-primary transition-colors">For Students</Link></li>
                <li><Link to="/register" className="hover:text-primary transition-colors">For Recruiters</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Contact</h3>
              <p className="text-muted-foreground text-sm">support@careerconnect.com</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CareerConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
