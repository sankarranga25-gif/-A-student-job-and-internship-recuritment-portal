import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
            Find Your Dream{' '}
            <span className="text-primary">Opportunity</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            CareerConnect bridges the gap between talented students and top recruiters. 
            Discover internships and jobs that match your skills and aspirations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={user ? "/jobs" : "/register"}
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-xl"
            >
              {user ? 'Browse Jobs' : 'Get Started'}
            </Link>
            <Link
              to="/login"
              className="bg-card hover:bg-muted text-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all border-2 border-border"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-12">
            Why Choose CareerConnect?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'For Students', desc: 'Apply to hundreds of internships and jobs with a single profile. Track all your applications in one place.' },
              { title: 'For Recruiters', desc: 'Post jobs, review applications, and manage candidates efficiently. Find the perfect fit for your team.' },
              { title: 'Easy to Use', desc: 'Simple registration, powerful search filters, and real-time application tracking. Everything you need.' },
            ].map((feature, i) => (
              <div key={i} className="bg-background p-8 rounded-xl border border-border shadow-sm">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">Ready to Launch Your Career?</h2>
          <p className="text-primary-foreground/90 mb-8 text-lg">
            Join thousands of students and recruiters already using CareerConnect.
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
