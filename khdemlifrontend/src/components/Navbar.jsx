// Navbar.jsx
import { useState, useEffect } from 'react';
import { Menu, X, Map, Home, Info, Layout, ChevronDown, Search } from 'lucide-react';
import Login from './Login';
import Register from './Register';
import UserSidebar from './UserSidebar';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  // New States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isUserSidebarOpen, setIsUserSidebarOpen] = useState(false);

  // Auth
  const { user, logout,userProfile } = useAuth();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Map', href: '/#map', icon: Map },
  ];

  const dropdownLinks = [
    { name: 'Components', href: '/components', icon: Layout },
    { name: 'UI Elements', href: '/ui-elements' },
    { name: 'Templates', href: '/templates' },
  ];

  return (
    <>
      <nav
        className={`sticky top-0 z-40 transition-all duration-500 ease-in-out bg-white/95 backdrop-blur-lg ${
          scrolled ? 'shadow-sm border-b border-gray-100' : 'border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-50 bg-white/0">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a
                href="/"
                className="text-2xl font-black tracking-tight text-gray-900 transition-colors hover:text-blue-600"
              >
                Khdemli
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group relative px-4 py-2 text-gray-700 font-medium transition-all duration-300 hover:text-gray-900"
                >
                  <span className="relative z-10">{link.name}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}

              {/* Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'components' ? null : 'components')}
                  className="group relative px-4 py-2 text-gray-700 font-medium transition-all duration-300 hover:text-gray-900 flex items-center gap-1"
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      activeDropdown === 'components' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                {/* Dropdown Menu */}
                {activeDropdown === 'components' && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2 animate-fadeInDown">
                    {dropdownLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-200"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {link.icon && <link.icon className="w-4 h-4" />}
                        <span className="font-medium">{link.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
                {/* Search Toggle */}
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                >
                  {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
                </button>

                {/* Get Started Button or User Avatar */}
                {user ? (
                  <button
                    onClick={() => setIsUserSidebarOpen(true)}
                    className="w-10 h-10 rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-bold flex items-center justify-center hover:bg-blue-200 transition-colors duration-300 shadow-sm overflow-hidden"
                  >
                    {userProfile?.profilephoto ? (
                      <img src={`http://localhost:2999/${userProfile.profilephoto}`} alt="Profile" className="w-full h-full border-2 border-blue-500 object-cover" />
                    ) : (
                      user.name ? user.name.charAt(0).toUpperCase() : 'U'
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className="btn-liquid px-6 py-2.5 bg-blue-200 border border-blue-300 text-gray-900 font-bold rounded-none transition-colors duration-300"
                  >
                    Get Started
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-gray-500 hover:text-gray-900 rounded-full"
              >
                {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Dropdown Overlay */}
        <div 
          className={`absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl transition-all duration-300 origin-top overflow-hidden ${
            isSearchOpen ? 'max-h-96 opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
          }`}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search artisans, services, or locations..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-lg font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            
            <div className="mt-6">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['Zellige', 'Woodwork', 'Pottery', 'Marrakech', 'Leather', 'Embroidery'].map(term => (
                  <button key={term} className="px-4 py-1.5 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 text-gray-600 hover:text-blue-700 text-sm font-medium rounded-full transition-colors">
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-[80vh] opacity-100 visible' : 'max-h-0 opacity-0 invisible'
          } overflow-hidden`}
        >
          <div className="py-4 space-y-2 px-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-3 px-4 py-3 text-gray-900 hover:bg-gray-50 rounded-xl font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <link.icon className="w-5 h-5 text-gray-500" />
                <span>{link.name}</span>
              </a>
            ))}

            <div className="space-y-2 pt-2 border-t border-gray-100">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                Resources
              </div>
              {dropdownLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-3 px-4 py-3 text-gray-900 hover:bg-gray-50 rounded-xl font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.icon && <link.icon className="w-5 h-5 text-gray-500" />}
                  <span>{link.name}</span>
                </a>
              ))}
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100">
              {user ? (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsUserSidebarOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-50 text-blue-700 border border-blue-200 font-bold rounded-none transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-xs overflow-hidden">
                    {userProfile?.photoprofile ? (
                      <img src={userProfile.photoprofile} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      user.name ? user.name.charAt(0).toUpperCase() : 'U'
                    )}
                  </div>
                  My Account
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsLoginModalOpen(true);
                  }}
                  className="btn-liquid w-full text-center px-6 py-3 bg-gray-900 text-white font-bold rounded-none transition-colors"
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modals */}
      <Login 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onSwitchToRegister={() => {
          setIsLoginModalOpen(false);
          setIsRegisterModalOpen(true);
        }}
      />
      
      <Register 
        isOpen={isRegisterModalOpen} 
        onClose={() => setIsRegisterModalOpen(false)} 
        onSwitchToLogin={() => {
          setIsRegisterModalOpen(false);
          setIsLoginModalOpen(true);
        }}
      />

      {/* User Sidebar */}
      <UserSidebar 
        isOpen={isUserSidebarOpen} 
        onClose={() => setIsUserSidebarOpen(false)} 
        user={user} 
        userProfile={userProfile}
        onLogout={logout} 
      />
    </>
  );
};

export default Navbar;