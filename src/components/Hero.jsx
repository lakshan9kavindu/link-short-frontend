import { useState } from 'react';
import { Link as RouterLink, Link } from 'react-router-dom';
import { ArrowRight, Link as LinkIcon, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const [url, setUrl] = useState('');
  const [shortened, setShortened] = useState(null);

  const handleShorten = (e) => {
    e.preventDefault();
    if (!url) return;
    // Mock shortening logic
    const mockCode = Math.random().toString(36).substring(2, 8);
    setShortened(`https://lnk.sh/${mockCode}`);
  };

  return (
    <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-8">
          <CheckCircle2 className="w-4 h-4" />
          <span>Trusted by 10,000+ creators and businesses</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
          Shorten your links. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Grow your audience.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Create custom short URLs in seconds. Track clicks, analyze your audience, and manage all your links in one place.
        </p>

        {/* Link shortener mock form */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleShorten} className="flex flex-col sm:flex-row gap-3 bg-white rounded-xl shadow-xl border border-gray-100 p-1">
            <div className="flex-1 relative">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="url"
                placeholder="Paste your long URL here"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full pl-10 pr-4 py-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder:text-gray-400"
                disabled={shortened}
              />
            </div>
            <button
              type="submit"
              disabled={!url || shortened}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
            >
              {shortened ? 'Shortened!' : <><ArrowRight className="w-5 h-5" /> Shorten</>}
            </button>
          </form>

          {shortened && (
            <div className="mt-4 flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-800 font-medium">Link shortened successfully</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 font-mono">{shortened}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(shortened)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register" className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
            Start shortening
          </Link>
          <RouterLink to="#features" className="px-8 py-4 bg-white text-gray-700 rounded-lg font-semibold text-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            Explore features
          </RouterLink>
        </div>
      </div>
    </section>
  );
}
