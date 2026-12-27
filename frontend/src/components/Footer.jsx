import React from 'react';

function Footer() {
  return (
    <footer className="bg-slate-50 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-3">Digital Student Grievance System</h3>
            <p className="text-gray-500 text-sm">
              Helping students report and resolve issues efficiently.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Contact Support</h4>
            <p className="text-gray-500 text-sm mb-2">
              📞 +91 98401 23456
            </p>
            <p className="text-gray-500 text-sm">
              📧 support@university.edu
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/login" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Login
                </a>
              </li>
              <li>
                <a href="/register" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Register
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-600 text-sm">
            © 2026 University Grievance Portal
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
