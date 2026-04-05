import React from 'react';
import { Link } from 'react-router-dom';
import { X, LogOut, User, Settings, Briefcase } from 'lucide-react';

const UserSidebar = ({ isOpen, onClose, user,userProfile, onLogout }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Sidebar Content */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-[101] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {user && (
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-black text-gray-900">Account</h2>
              <button 
                onClick={onClose} 
                className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-none transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* User Profile Summary */}
            <div className="p-6 border-b border-blue-500 bg-gray-50 flex flex-col items-center">
              {userProfile.profilephoto ? (
                <div >
                  <img  src={`http://localhost:2999/${userProfile.profilephoto}`} alt="Profile" className="w-20 h-20 border-2 border-blue-500 rounded-full object-cover mb-4" />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-black mb-4 shadow-inner border border-blue-200">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-900">{user.name || 'User'}</h3>
              <p className="text-sm text-gray-500 font-medium">{user.email}</p>
            </div>

            {/* Links */}
            <div className="p-4 flex-1 space-y-1">
              <Link to="/profile" onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-none transition-colors font-medium">
                <User className="w-5 h-5" />
                My Profile
              </Link>
              <Link to="/projects" onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-none transition-colors font-medium">
                <Briefcase className="w-5 h-5" />
                My Projects
              </Link>
              <Link to="/settings" onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-none transition-colors font-medium">
                <Settings className="w-5 h-5" />
                Settings
              </Link>
            </div>

            {/* Footer Logout */}
            <div className="p-4 border-t border-gray-100">
              <button 
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-gray-900 border border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 font-bold rounded-none transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default UserSidebar;
