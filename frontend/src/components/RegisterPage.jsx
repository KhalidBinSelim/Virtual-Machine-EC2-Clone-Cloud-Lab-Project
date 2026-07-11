import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * RegisterPage — AWS-style account creation page.
 */
export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await register(username, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-aws-bg flex flex-col">
      {/* Top bar */}
      <div className="bg-aws-navy h-[50px] flex items-center px-6 shadow-md">
        <div className="flex items-center gap-2">
          <svg className="w-7 h-7 text-aws-orange" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
          <span className="text-white text-aws-lg font-bold tracking-wide">Cloud Console</span>
        </div>
      </div>

      {/* Register form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="bg-white border border-aws-border rounded-lg shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 py-5 border-b border-aws-border bg-aws-gray-bg">
              <h1 className="text-aws-2xl font-bold text-aws-text text-center">Create account</h1>
              <p className="text-aws-sm text-aws-text-secondary text-center mt-1">
                Mini EC2 Cloud Console
              </p>
            </div>

            {/* Form body */}
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              {error && (
                <div className="bg-aws-red-bg border border-aws-red/30 rounded px-3 py-2.5 flex items-start gap-2">
                  <svg className="w-4 h-4 text-aws-red flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="text-aws-sm text-aws-red font-medium">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-aws-sm font-semibold text-aws-text mb-1">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  autoComplete="username"
                  className="w-full px-3 py-2 border border-aws-border rounded-sm text-aws-base text-aws-text placeholder-aws-text-label focus:outline-none focus:ring-1 focus:ring-aws-blue focus:border-aws-blue"
                />
                <p className="text-[11px] text-aws-text-label mt-0.5">3–30 characters</p>
              </div>

              <div>
                <label className="block text-aws-sm font-semibold text-aws-text mb-1">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full px-3 py-2 border border-aws-border rounded-sm text-aws-base text-aws-text placeholder-aws-text-label focus:outline-none focus:ring-1 focus:ring-aws-blue focus:border-aws-blue"
                />
              </div>

              <div>
                <label className="block text-aws-sm font-semibold text-aws-text mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                  className="w-full px-3 py-2 border border-aws-border rounded-sm text-aws-base text-aws-text placeholder-aws-text-label focus:outline-none focus:ring-1 focus:ring-aws-blue focus:border-aws-blue"
                />
              </div>

              <div>
                <label className="block text-aws-sm font-semibold text-aws-text mb-1">Confirm password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  className="w-full px-3 py-2 border border-aws-border rounded-sm text-aws-base text-aws-text placeholder-aws-text-label focus:outline-none focus:ring-1 focus:ring-aws-blue focus:border-aws-blue"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 bg-aws-orange text-white font-semibold text-aws-sm rounded-[4px] hover:bg-aws-orange-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </form>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-aws-border bg-aws-gray-bg text-center">
              <p className="text-aws-sm text-aws-text-secondary">
                Already have an account?{' '}
                <Link to="/login" className="text-aws-blue hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
