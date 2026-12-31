import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CalendarDays,
  Check,
  Copy,
  ExternalLink,
  Link as LinkIcon,
  LogOut,
  MousePointerClick,
  Plus,
  RefreshCw,
  Trash2,
  Zap,
} from 'lucide-react';
import analyticsApi from '../api/analyticsApi';
import linkApi from '../api/linkApi';
import { useAuth } from '../context/AuthContext';

const EMPTY_SUMMARY = {
  totalLinks: 0,
  totalClicks: 0,
  clicksToday: 0,
};

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function getErrorMessage(error, fallback) {
  const status = error.response?.status;
  const data = error.response?.data;

  if (status === 401) {
    return 'Your session has expired. Please log in again.';
  }
  if (data?.message) {
    return data.message;
  }
  if (error.code === 'ECONNABORTED') {
    return 'The request timed out. Please try again.';
  }
  return fallback || 'Could not connect to the server. Make sure the backend is running.';
}

function StatCard({ icon: Icon, label, value, iconClassName, iconBgClassName }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">
            {Number(value ?? 0).toLocaleString()}
          </p>
        </div>
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBgClassName}`}
        >
          <Icon className={`w-6 h-6 ${iconClassName}`} />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [links, setLinks] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [confirmingId, setConfirmingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) return undefined;

    let ignore = false;

    Promise.all([linkApi.getLinks(), analyticsApi.getSummary()])
      .then(([linksResponse, summaryResponse]) => {
        if (ignore) return;
        const data = linksResponse.data;
        setLinks(Array.isArray(data) ? data : []);

        const summaryData = summaryResponse.data || {};
        setSummary({
          totalLinks: summaryData.totalLinks ?? 0,
          totalClicks: summaryData.totalClicks ?? 0,
          clicksToday: summaryData.clicksToday ?? 0,
        });
      })
      .catch((err) => {
        if (ignore) return;
        setLinks([]);
        setError(getErrorMessage(err, 'Could not load your dashboard. Please try again.'));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [isAuthenticated, reloadKey]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.isVerified === false) {
    return <Navigate to="/verify-email" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const handleReload = () => {
    setActionError('');
    setError('');
    setLoading(true);
    setReloadKey((key) => key + 1);
  };

  const removeLinkFromState = (id) => {
    const removed = links.find((link) => link.id === id);
    setLinks((previous) => previous.filter((link) => link.id !== id));
    if (removed) {
      setSummary((previous) => ({
        ...previous,
        totalLinks: Math.max(0, previous.totalLinks - 1),
        totalClicks: Math.max(0, previous.totalClicks - (removed.clickCount ?? 0)),
      }));
    }
    setConfirmingId(null);
  };

  const handleDelete = async (id) => {
    setActionError('');
    setDeletingId(id);
    try {
      await linkApi.deleteLink(id);
      removeLinkFromState(id);
    } catch (err) {
      if (err.response?.status === 404) {
        removeLinkFromState(id);
        setActionError('That link no longer exists, so it was removed from the list.');
      } else {
        setActionError(getErrorMessage(err, 'Could not delete the link. Please try again.'));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopy = async (link) => {
    try {
      await navigator.clipboard.writeText(link.shortUrl);
      setCopiedId(link.id);
      window.setTimeout(() => setCopiedId((current) => (current === link.id ? null : current)), 2000);
    } catch {
      setActionError('Could not copy to clipboard. Please copy the link manually.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex flex-col">
      <header className="w-full px-4 sm:px-6 lg:px-8 py-5 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span>Link<span className="text-blue-600">Short</span></span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/shorten"
              className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Shorten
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
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">Your links</h1>
              <p className="text-gray-600">
                Manage your links and track their performance at a glance.
              </p>
            </div>
            <Link
              to="/shorten"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
            >
              <Plus className="w-4 h-4" />
              Shorten a link
            </Link>
          </div>

          {actionError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{actionError}</span>
            </div>
          )}

          {loading ? (
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 p-12 flex flex-col items-center justify-center text-gray-500">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-sm">Loading your links...</p>
            </div>
          ) : error ? (
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 p-10 text-center">
              <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Could not load your dashboard</h2>
              <p className="text-sm text-gray-600 mb-6">{error}</p>
              <button
                type="button"
                onClick={handleReload}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Try again
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <StatCard
                  icon={LinkIcon}
                  label="Total links"
                  value={summary.totalLinks}
                  iconBgClassName="bg-blue-50"
                  iconClassName="text-blue-600"
                />
                <StatCard
                  icon={MousePointerClick}
                  label="Total clicks"
                  value={summary.totalClicks}
                  iconBgClassName="bg-purple-50"
                  iconClassName="text-purple-600"
                />
                <StatCard
                  icon={CalendarDays}
                  label="Clicks today"
                  value={summary.clicksToday}
                  iconBgClassName="bg-green-50"
                  iconClassName="text-green-600"
                />
              </div>

              {links.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 p-12 text-center">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center">
                <LinkIcon className="w-7 h-7 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">No links yet</h2>
              <p className="text-sm text-gray-600 mb-6">
                Shorten your first link and it will show up here.
              </p>
              <Link
                to="/shorten"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
              >
                <Plus className="w-4 h-4" />
                Shorten a link
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100 text-left">
                  <thead className="bg-gray-50/70">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Short link
                      </th>
                      <th scope="col" className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Destination
                      </th>
                      <th scope="col" className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Clicks
                      </th>
                      <th scope="col" className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Created
                      </th>
                      <th scope="col" className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {links.map((link) => {
                      const isConfirming = confirmingId === link.id;
                      const isDeleting = deletingId === link.id;
                      return (
                        <tr key={link.id} className="hover:bg-gray-50/60 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <a
                                href={link.shortUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                              >
                                {link.shortUrl}
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopy(link)}
                                aria-label={`Copy ${link.shortUrl}`}
                                title={copiedId === link.id ? 'Copied' : 'Copy short link'}
                                className="inline-flex items-center justify-center rounded-md p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                              >
                                {copiedId === link.id ? (
                                  <Check className="w-4 h-4 text-green-600" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </button>
                              <a
                                href={link.shortUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${link.shortUrl}`}
                                title="Open short link"
                                className="inline-flex items-center justify-center rounded-md p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </div>
                          </td>
                          <td className="px-6 py-4 max-w-xs">
                            <span
                              className="block truncate text-sm text-gray-700"
                              title={link.longUrl}
                            >
                              {link.longUrl}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {link.clickCount ?? 0}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(link.createdAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            {isConfirming ? (
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDelete(link.id)}
                                  disabled={isDeleting}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  {isDeleting ? 'Deleting...' : 'Confirm'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmingId(null)}
                                  disabled={isDeleting}
                                  className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-60"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setActionError('');
                                  setConfirmingId(link.id);
                                }}
                                aria-label={`Delete ${link.shortUrl}`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
