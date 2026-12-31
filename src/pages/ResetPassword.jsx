import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Zap,
} from 'lucide-react';
import authApi from '../api/authApi';

function validateForm({ newPassword, confirmPassword }) {
  const errors = {};

  if (!newPassword) {
    errors.newPassword = 'New password is required';
  } else if (newPassword.length < 8) {
    errors.newPassword = 'Password must be at least 8 characters';
  } else if (newPassword.length > 100) {
    errors.newPassword = 'Password must not exceed 100 characters';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your new password';
  } else if (confirmPassword !== newPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
}

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = (searchParams.get('token') || '').trim();

  const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setFieldErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
    if (serverError) setServerError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    if (!token) {
      setServerError('This reset link is missing its token. Please request a new one.');
      return;
    }

    const errors = validateForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.resetPassword({
        token,
        newPassword: form.newPassword,
      });
      setSuccessMessage(response.data?.message || 'Password reset successfully');
    } catch (error) {
      const data = error.response?.data;

      if (data?.errors) {
        setFieldErrors(data.errors);
      }

      if (data?.message) {
        setServerError(data.message);
      } else if (error.code === 'ECONNABORTED') {
        setServerError('The request timed out. Please try again.');
      } else {
        setServerError('Could not connect to the server. Make sure the backend is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  const tokenProblem = serverError && /token/i.test(serverError);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex flex-col">
      <header className="w-full px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span>Link<span className="text-blue-600">Short</span></span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 p-8">
          {!token ? (
            <div className="text-center">
              <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Invalid reset link</h1>
              <p className="text-sm text-gray-600 mb-7">
                This password reset link is missing its token. Please request a new one.
              </p>
              <Link
                to="/forgot-password"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
              >
                Request a new reset link
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="mt-4 text-sm text-gray-600">
                <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
                  Back to login
                </Link>
              </p>
            </div>
          ) : successMessage ? (
            <div className="text-center">
              <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Password reset</h1>
              <p className="text-sm text-gray-600 mb-7">
                {successMessage}. You can now log in with your new password.
              </p>
              <Link
                to="/login"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
              >
                Go to login
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Choose a new password</h1>
                <p className="text-sm text-gray-600">
                  Enter and confirm your new password below.
                </p>
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <span>{serverError}</span>
                    {tokenProblem && (
                      <p className="mt-1 text-xs text-red-600">
                        <Link to="/forgot-password" className="underline font-medium">
                          Request a new reset link
                        </Link>
                      </p>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1.5">
                    New password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="newPassword"
                      name="newPassword"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      value={form.newPassword}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.newPassword)}
                      aria-describedby={fieldErrors.newPassword ? 'newPassword-error' : undefined}
                      className={`w-full rounded-lg border pl-10 pr-12 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                        fieldErrors.newPassword
                          ? 'border-red-300 focus:ring-red-500/30 focus:border-red-500'
                          : 'border-gray-200 focus:ring-blue-500/30 focus:border-blue-500'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((previous) => !previous)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {fieldErrors.newPassword && (
                    <p id="newPassword-error" className="mt-1.5 text-sm text-red-600">
                      {fieldErrors.newPassword}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Confirm new password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      placeholder="Re-enter your new password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      aria-invalid={Boolean(fieldErrors.confirmPassword)}
                      aria-describedby={fieldErrors.confirmPassword ? 'confirmPassword-error' : undefined}
                      className={`w-full rounded-lg border pl-10 pr-12 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                        fieldErrors.confirmPassword
                          ? 'border-red-300 focus:ring-red-500/30 focus:border-red-500'
                          : 'border-gray-200 focus:ring-blue-500/30 focus:border-blue-500'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((previous) => !previous)}
                      aria-label={showConfirm ? 'Hide password confirmation' : 'Show password confirmation'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {fieldErrors.confirmPassword && (
                    <p id="confirmPassword-error" className="mt-1.5 text-sm text-red-600">
                      {fieldErrors.confirmPassword}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Resetting password...' : 'Reset password'}
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-600">
                Remembered your password?{' '}
                <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
                  Log in
                </Link>
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
