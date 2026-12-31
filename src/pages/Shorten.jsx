import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Link as LinkIcon,
  LogOut,
  Zap,
} from 'lucide-react';
import linkApi from '../api/linkApi';
import { useAuth } from '../context/AuthContext';

const MAX_URL_LENGTH = 2048;

function validateUrl(longUrl) {
  const errors = {};
  const trimmed = longUrl.trim();

  if (!trimmed) {
    errors.longUrl = 'URL is required';
  } else if (trimmed.length > MAX_URL_LENGTH) {
    errors.longUrl = `URL must not exceed ${MAX_URL_LENGTH} characters`;
  } else if (!/^https?:\/\//i.test(trimmed)) {
    errors.longUrl = 'URL must start with http:// or https://';
  } else {
    try {
      const parsed = new URL(trimmed);
      if (!parsed.hostname) {
        errors.longUrl = 'Enter a valid URL';
      }
    } catch {
      errors.longUrl = 'Enter a valid URL';
    }
  }

  return errors;
}

export default function Shorten() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [longUrl, setLongUrl] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.isVerified === false) {
    return <Navigate to="/verify-email" replace />;
  }

  const handleChange = (event) => {
    setLongUrl(event.target.value);
    if (fieldErrors.longUrl) {
      setFieldErrors({});
    }
    if (serverError) setServerError('');
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const errors = validateUrl(longUrl);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const response = await linkApi.createShortLink({ longUrl: longUrl.trim() });
      setResult(response.data);
      setCopied(false);
    } catch (error) {
      const status = error.response?.status;
      const data = error.response?.data;

      if (data?.errors) {
        setFieldErrors(data.errors);
      }

      if (status === 401) {
        setServerError('Your session has expired. Please log in again.');
      } else if (data?.message) {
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

  const handleCopy = async () => {
    if (!result?.shortUrl) return;

    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setServerError('Could not copy to clipboard. Please copy the link manually.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex flex-col">
      <header className="w-full px-4 sm:px-6 lg:px-8 py-5 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span>Link<span className="text-blue-600">Short</span></span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Dashboard
            </Link>
            <span className="hidden sm:inline text-sm text-gray-600 max-w-48 truncate" title={user?.email}>
              {user?.name || user?.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-10">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Shorten a link</h1>
            <p className="text-gray-600">
              Paste a long URL and get a short, shareable link.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 p-8">
            {serverError && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="longUrl" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Destination URL
                </label>
                <div className="relative">
                  <LinkIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="longUrl"
                    name="longUrl"
                    type="url"
                    autoComplete="off"
                    placeholder="https://example.com/very/long/path?utm_source=..."
                    value={longUrl}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.longUrl)}
                    aria-describedby={fieldErrors.longUrl ? 'longUrl-error' : undefined}
                    className={`w-full rounded-lg border pl-10 pr-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                      fieldErrors.longUrl
                        ? 'border-red-300 focus:ring-red-500/30 focus:border-red-500'
                        : 'border-gray-200 focus:ring-blue-500/30 focus:border-blue-500'
                    }`}
                  />
                </div>
                {fieldErrors.longUrl && (
                  <p id="longUrl-error" className="mt-1.5 text-sm text-red-600">
                    {fieldErrors.longUrl}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Shortening...' : 'Shorten link'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {result && (
              <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-2 text-green-800 font-medium mb-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span>Your short link is ready</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 min-w-0 rounded-lg border border-green-200 bg-white px-4 py-2.5 font-mono text-sm text-gray-900 truncate">
                    {result.shortUrl}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <a
                      href={result.shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open
                    </a>
                  </div>
                </div>

                <p className="mt-3 text-xs text-gray-600 break-all">
                  <span className="font-medium text-gray-700">Destination:</span> {result.longUrl}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
