import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import useAuth from '../../hooks/useAuth';
import { Mail, Eye, EyeOff } from 'lucide-react';
import bgImg from '../../assets/hero.png';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Invalid email or password. Please try again.');
      }
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="absolute inset-0 bg-black opacity-80" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-sm bg-white rounded-md shadow-2xl p-8">

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-lg font-semibold">Welcome, Admin</h2>
          <p className="text-xs text-gray-500 mt-1">Please enter your details to Sign In</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="sr-only">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Mail size={16} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email"
                className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-md bg-white text-sm placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="sr-only">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Mail className="hidden" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Password"
                className="w-full pl-3 pr-10 py-3 border border-gray-200 rounded-md bg-white text-sm placeholder-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500"
              >
                {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 rounded-md text-sm"
          >
            {loading ? 'Signing in…' : 'Login'}
          </button>

          {/* Error */}
          {error && (
            <div className="mt-2 bg-red-50 border border-red-100 rounded-md p-3 text-center">
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </div>
          )}

        </form>
      </div>
    </div>
  );
}