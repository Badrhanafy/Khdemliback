import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-gray-300 relative overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-0 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900 mix-blend-screen filter blur-[120px] opacity-20 pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-3xl font-black text-white tracking-tight uppercase mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white text-xl">K</span>
              Khdemli
            </h3>
            <p className="text-gray-400 font-medium leading-relaxed mb-8 max-w-sm">
              Morocco's premium platform connecting skilled artisans with the right opportunities. Build your legacy with us.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-3 bg-gray-800 hover:bg-blue-600 hover:text-white transition-all duration-300 rounded-none border border-gray-700 hover:border-blue-500 group">
                <FaFacebook className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="p-3 bg-gray-800 hover:bg-pink-600 hover:text-white transition-all duration-300 rounded-none border border-gray-700 hover:border-pink-500 group">
                <FaInstagram className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="p-3 bg-gray-800 hover:bg-blue-400 hover:text-white transition-all duration-300 rounded-none border border-gray-700 hover:border-blue-400 group">
                <FaTwitter className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="p-3 bg-gray-800 hover:bg-blue-700 hover:text-white transition-all duration-300 rounded-none border border-gray-700 hover:border-blue-700 group">
                <FaLinkedin className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Home</a></li>
              <li><a href="#features" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Features</a></li>
              <li><a href="#location" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Location</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Contact</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Find Artisans</a></li>
              <li><a href="/artisan/signup" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Register as Pro</a></li>
              <li><a href="/profile" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Your Dashboard</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-medium flex items-center gap-2 group"><span className="w-0 overflow-hidden group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300"></span>Join Our Team</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Stay Updated</h4>
            <p className="text-gray-400 font-medium mb-4">Subscribe to our newsletter for the latest updates and opportunities.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors rounded-none"
                required
              />
              <button 
                type="submit" 
                className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wide transition-colors border border-blue-600 rounded-none"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} Khdemli. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
