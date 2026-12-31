import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Zap, Link as LinkIcon, ShieldCheck, BarChart3, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  return (
    <nav className="navbar fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span>Link<span className="text-blue-600">Short</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Features
            </Link>
            <Link to="#how-it-works" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              How it works
            </Link>
            <Link to="#pricing" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Pricing
            </Link>
            <Link to="#about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              About
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/shorten" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                  Shorten
                </Link>
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                  Dashboard
                </Link>
                <span className="text-sm text-gray-600 max-w-40 truncate" title={user?.email}>
                  {user?.name || user?.email}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 text-gray-600 hover:text-blue-600 font-medium transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                  Login
                </Link>
                <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-gray-600" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-4 py-3 space-y-2">
            <Link to="/" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
              Features
            </Link>
            <Link to="#how-it-works" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
              How it works
            </Link>
            <Link to="#pricing" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
              Pricing
            </Link>
            <Link to="#about" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
              About
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/shorten" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  Shorten
                </Link>
                <Link to="/dashboard" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  Dashboard
                </Link>
                <div className="px-4 py-2 text-sm text-gray-600 truncate" title={user?.email}>
                  Signed in as {user?.name || user?.email}
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full inline-flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  Login
                </Link>
                <Link to="/register" className="block px-4 py-2 bg-blue-600 text-white text-center rounded-lg font-medium">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
