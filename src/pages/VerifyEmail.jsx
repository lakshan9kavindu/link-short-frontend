import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  Zap,
} from 'lucide-react';
import authApi from '../api/authApi';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = (searchParams.get('token') || '').trim();

  const [status, setStatus] = useState(token ? 'verifying' : 'error');
  const [message, setMessage] = useState(token ? '' : 'Verification token is missing.');
  const requestedTokenRef = useRef(null);

  useEffect(() => {
    if (!token) {
      return;
    }

    // Guard against duplicate requests in React StrictMode.
    if (requestedTokenRef.current === token) {
      return;
    }
    requestedTokenRef.current = token;

    setStatus('verifying');
    setMessage('');

    authApi
      .verifyEmail(token)
      .then((response) => {
        setStatus('success');
        setMessage(response.data?.message || 'Email verified successfully');
      })
      .catch((error) => {
        const data = error.response?.data;
        setStatus('error');

        if (data?.message) {
          setMessage(data.message);
        } else if (error.code === 'ECONNABORTED') {
          setMessage('The request timed out. Please try again.');
        } else if (!error.response) {
          setMessage('Could not connect to the server. Make sure the backend is running.');
        } else {
          setMessage('Could not verify your email. Please try again.');
        }
      });
  }, [token]);

  const isVerifying = status === 'verifying';
  const isSuccess = status === 'success';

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
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-blue-500/5 border border-gray-100 p-8 text-center">
          {isVerifying && (
            <>
              <div className="mx-auto w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-5">
                <div
                  className="w-7 h-7 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"
                  role="status"
                  aria-label="Verifying email"
                />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Verifying your email...</h1>
              <p className="text-sm text-gray-600">
                Please wait while we confirm your email address. This only takes a moment.
              </p>
            </>
          )}

          {!isVerifying && isSuccess && (
            <>
              <div className="mx-auto w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Email verified!</h1>
              <p className="text-sm text-gray-600 mb-6">
                {message}. Your account is now active and you can log in.
              </p>
              <div className="space-y-3">
                <Link
                  to="/login"
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                >
                  Go to Login
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/"
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Back to home
                </Link>
              </div>
            </>
          )}

          {!isVerifying && !isSuccess && (
            <>
              <div className="mx-auto w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-5">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Verification failed</h1>
              <div
                role="alert"
                className="mb-6 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 text-left"
              >
                <Mail className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{message}</span>
              </div>
              <p className="text-sm text-gray-600 mb-6">
                The verification link may be invalid, expired, or already used. You can register
                again or contact support if the problem continues.
              </p>
              <div className="space-y-3">
                <Link
                  to="/register"
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                >
                  Back to Register
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/login"
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-lg font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Go to Login
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
