import { Link } from 'react-router-dom';
import { Zap, Mail, Code2, X } from 'lucide-react';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Security', 'Status'],
  Resources: ['Help Center', 'API Docs', 'Status', 'Community'],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">Link<span className="text-blue-400">Short</span></span>
            </div>
            <p className="text-gray-400 text-sm max-w-xs">
              The simplest way to shorten, track, and grow your links.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-8 h-8 rounded bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <X className="w-5 h-5" />
              </a>
              <a href="#" className="w-8 h-8 rounded bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Code2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-gray-300 mb-6 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} LinkShort. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-gray-400 text-sm hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="#" className="text-gray-400 text-sm hover:text-white transition-colors">
              Terms
            </Link>
            <Link to="#" className="text-gray-400 text-sm hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
