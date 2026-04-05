import React, { useState, useRef } from 'react';
import axios from 'axios';
import { FaPhone, FaLinkedin, FaInstagram, FaTwitter, FaFacebook } from 'react-icons/fa';
import { ChevronDown, ChevronUp, MapPin, ExternalLink, Image as ImageIcon } from "lucide-react";
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const getImageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:image')) return path;
  return `http://localhost:2999/${path.replace(/\\/g, '/')}`;
};

const Profile = () => {
  const { user, userProfile, isLoading, checkAuthStatus } = useAuth();
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });
  
  // Added preview state to fix the undefined error
  const [preview, setPreview] = useState({ profilephoto: '', coverphoto: '' });
  
  const [formData, setFormData] = useState({
    jobTitle: '',
    description: '',
    city: '',
    phone: '',
    locationLink: '',
    profilephoto: null, // Initialized as null for files
    coverphoto: null,   // Initialized as null for files
    facebook: '',
    instagram: '',
    twitter: '',
    linkedin: ''
  });

  const fileInputRefProfile = useRef(null);
  const fileInputRefCover = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      // Store the real binary File object in state
      setFormData(prev => ({ ...prev, [field]: file }));
      
      // Generate preview for the UI
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(prev => ({ ...prev, [field]: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProfile = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage({ type: '', text: '' });

    try {
      const data = new FormData();
      
      // Append text fields
      data.append("jobTitle", formData.jobTitle);
      data.append("description", formData.description);
      data.append("city", formData.city);
      data.append("phone", formData.phone);
      data.append("locationLink", formData.locationLink);
      
      // Added missing social links
      if (formData.facebook) data.append("facebook", formData.facebook);
      if (formData.instagram) data.append("instagram", formData.instagram);
      if (formData.twitter) data.append("twitter", formData.twitter);
      if (formData.linkedin) data.append("linkedin", formData.linkedin);

      // Append files as binary (Ensure your backend multer expects 'profilePhoto' and 'coverPhoto')
      if (formData.profilephoto instanceof File) {
        data.append("profilePhoto", formData.profilephoto);
      }
      if (formData.coverphoto instanceof File) {
        data.append("coverPhoto", formData.coverphoto);
      }

      const response = await axios.post(
        "http://localhost:2999/api/profile/create",
        data,
        { 
          withCredentials: true, 
          headers: { 
            "Content-Type": "multipart/form-data" 
            // Note: Axios automatically sets the boundary for multipart/form-data, 
            // but setting it explicitly like this is usually fine.
          } 
        }
      );

      setSubmitMessage({ type: 'success', text: 'Profile created successfully!' });
      
      // Optionally refresh auth status or user data here
      if (checkAuthStatus) await checkAuthStatus();

    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: error.response?.data?.message || 'حدث خطأ، حاول مرة أخرى.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Ensure user is redirected if not logged in
  if (!user) {
    if (typeof window !== 'undefined') window.location.href = '/';
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      
      <main className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 mt-16 animate-fadeInUp">
        
        {userProfile ? (
          /* ========================================================= */
          /* PROFESSIONAL PROFILE DASHBOARD RENDER                       */
          /* ========================================================= */
          <div className="bg-white border border-gray-200 shadow-sm rounded-none overflow-hidden relative">
            {/* Cover Photo */}
            <div className="h-64 sm:h-80 w-full relative group bg-gray-900 border-b-4 border-blue-500 overflow-hidden">
              {userProfile.coverphoto ? (
                <img src={getImageUrl(userProfile.coverphoto)} alt="Cover" className="w-full h-full object-cover opacity-90" />
              ) : (
                <div className="w-full h-full opacity-10 flex items-center justify-center">
                  <span className="text-white text-9xl font-black italic tracking-tighter">PRO</span>
                </div>
              )}
            </div>
            
            <div className="px-8 pb-12">
              {/* Profile Photo over Cover */}
              <div className="relative -mt-24 mb-6 flex flex-col md:flex-row justify-between items-center md:items-end gap-6">
                <div className="w-48 h-48 rounded-none bg-white border-8 border-white shadow-2xl flex items-center justify-center overflow-hidden bg-gray-50 z-10 text-7xl font-black text-blue-600 shrink-0">
                  {userProfile.profilephoto ? (
                    <img src={getImageUrl(userProfile.profilephoto)} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    user.name ? user.name.charAt(0).toUpperCase() : 'U'
                  )}
                  
                </div>
                
                
                <button className="btn-liquid px-8 py-3.5 bg-gray-900 border border-black text-white font-bold transition-colors duration-300 shadow-sm w-full md:w-auto">
                  <span className="relative z-10">Edit Professional Profile</span>
                </button>
              </div>
              
              {/* Info Payload */}
              <div className="space-y-6 mt-8">
                 <div className="text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">{user.name}</h2>
                    <p className="text-2xl text-blue-600 font-bold mt-2">{userProfile.jobTitle}</p>
                 </div>
                 
                 <p className="text-gray-700 text-lg md:text-xl leading-relaxed max-w-4xl text-center md:text-left">
                    {userProfile.description}
                 </p>
                 
                 <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-8 border-t border-gray-100">
                    {userProfile.city && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-800 font-bold rounded-none border border-gray-200">
                        <MapPin className="w-5 h-5 text-gray-500" /> {userProfile.city}
                      </div>
                    )}
                    {userProfile.phone && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-800 font-bold rounded-none border border-gray-200">
                        <FaPhone className="w-5 h-5 text-gray-500" /> {userProfile.phone}
                      </div>
                    )}
                    {userProfile.locationLink && (
                      <a href={userProfile.locationLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:border-blue-300 font-bold rounded-none border border-blue-200 transition-colors">
                        <ExternalLink className="w-5 h-5" /> View on Map
                      </a>
                    )}
                 </div>
                 
                 {/* Socials */}
                 {userProfile.socialLinks && (userProfile.socialLinks.facebook || userProfile.socialLinks.instagram || userProfile.socialLinks.twitter || userProfile.socialLinks.linkedin) && (
                   <div className="pt-8 flex flex-wrap gap-4 justify-center md:justify-start">
                      {userProfile.socialLinks.linkedin && <a href={userProfile.socialLinks.linkedin} className="p-4 bg-gray-50 hover:bg-[#0077b5] hover:text-white text-gray-600 transition-colors rounded-none border border-gray-200"><FaLinkedin className="w-6 h-6" /></a>}
                      {userProfile.socialLinks.facebook && <a href={userProfile.socialLinks.facebook} className="p-4 bg-gray-50 hover:bg-[#1877f2] hover:text-white text-gray-600 transition-colors rounded-none border border-gray-200"><FaFacebook className="w-6 h-6" /></a>}
                      {userProfile.socialLinks.instagram && <a href={userProfile.socialLinks.instagram} className="p-4 bg-gray-50 hover:bg-[#e4405f] hover:text-white text-gray-600 transition-colors rounded-none border border-gray-200"><FaInstagram className="w-6 h-6" /></a>}
                      {userProfile.socialLinks.twitter && <a href={userProfile.socialLinks.twitter} className="p-4 bg-gray-50 hover:bg-black hover:text-white text-gray-600 transition-colors rounded-none border border-gray-200"><FaTwitter className="w-6 h-6" /></a>}
                   </div>
                 )}
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* STANDARD SETTINGS & REGISTRATION FOR UNREGISTERED USERS     */
          /* ========================================================= */
          <>
            <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">Your Profile</h1>
            
            <div className="bg-white border border-gray-200 shadow-sm rounded-none p-8 md:p-12 mb-8 relative overflow-hidden">
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none"></div>

              <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-12 z-10">
                <div className="w-32 h-32 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-5xl font-black shadow-inner border-2 border-blue-200 shrink-0">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                
                <div className="flex-1 text-center md:text-left space-y-2">
                  <h2 className="text-3xl font-bold text-gray-900">{user.name}</h2>
                  <div className="text-lg text-gray-500 font-medium pb-3 mb-3 border-b border-gray-100 inline-block md:block">{user.email}</div>
                  
                  <div className="pt-2 flex items-center justify-center md:justify-start gap-4">
                    <span className="px-4 py-1.5 bg-green-100 text-green-700 text-sm font-bold tracking-wide uppercase">Active Account</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Settings Section */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-none overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Account Settings</h3>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue={user.name} 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-900"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    defaultValue={user.email} 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-900"
                    readOnly
                  />
                </div>
              </div>
            </div>


        {/* Become a Professional Section */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-none overflow-hidden mt-8">
          <button 
            type="button"
            onClick={() => setIsAccordionOpen(!isAccordionOpen)}
            className="w-full p-6 border-b border-gray-100 bg-gray-50 flex items-center justify-between hover:bg-gray-100 transition-colors"
          >
            <h3 className="text-xl font-bold text-gray-900">Become a Professional</h3>
            {isAccordionOpen ? <ChevronUp className="w-6 h-6 text-gray-500" /> : <ChevronDown className="w-6 h-6 text-gray-500" />}
          </button>
          
          <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isAccordionOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <form onSubmit={handleCreateProfile} className="p-8 space-y-6">
              
              {submitMessage.text && (
                <div className={`p-4 text-sm font-bold border ${submitMessage.type === 'error' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
                  {submitMessage.text}
                </div>
              )}

              <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Profile Photo</label>
                  <div 
                    onClick={() => fileInputRefProfile.current?.click()}
                    className="w-full h-40 border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 hover:border-blue-400 transition-colors overflow-hidden relative"
                  >
                    {preview.profilephoto ? (
                      <img src={preview.profilephoto} alt="Profile Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <ImageIcon className="w-6 h-6 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-500 font-medium">Click to upload</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={fileInputRefProfile} accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'profilephoto')} />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Cover Photo</label>
                  <div 
                    onClick={() => fileInputRefCover.current?.click()}
                    className="w-full h-40 border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 hover:border-blue-400 transition-colors overflow-hidden relative"
                  >
                    {preview.coverphoto ? (
                      <img src={preview.coverphoto} alt="Cover Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <ImageIcon className="w-6 h-6 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-500 font-medium">Click to upload</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={fileInputRefCover} accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'coverphoto')} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-gray-100">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Job Title</label>
                  <input 
                    type="text" 
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Master Plumber"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-900"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                  <input 
                    type="text" 
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Casablanca"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="e.g. +212600000000"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Location Link (Google Maps)</label>
                  <input 
                    type="url" 
                    name="locationLink"
                    value={formData.locationLink}
                    onChange={handleChange}
                    placeholder="https://maps.google.com/..."
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Describe your services, experience, and why customers should choose you..."
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-900 resize-y"
                ></textarea>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Social Media Links (Optional)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><FaFacebook className="w-4 h-4 text-[#1877f2]" /> Facebook</label>
                    <input type="url" name="facebook" value={formData.facebook} onChange={handleChange} placeholder="https://facebook.com/..." className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 transition-all text-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><FaInstagram className="w-4 h-4 text-[#e4405f]" /> Instagram</label>
                    <input type="url" name="instagram" value={formData.instagram} onChange={handleChange} placeholder="https://instagram.com/..." className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 transition-all text-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><FaTwitter className="w-4 h-4 text-[#1da1f2]" /> Twitter</label>
                    <input type="url" name="twitter" value={formData.twitter} onChange={handleChange} placeholder="https://twitter.com/..." className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 transition-all text-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><FaLinkedin className="w-4 h-4 text-[#0a66c2]" /> LinkedIn</label>
                    <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/..." className="w-full px-4 py-3 bg-white border border-gray-300 rounded-none text-sm font-medium focus:outline-none focus:border-blue-500 transition-all text-gray-900" />
                  </div>
                </div>
              </div>

              <div className="pt-8 flex justify-end">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-liquid px-10 py-4 bg-blue-600 border border-blue-700 text-white font-bold rounded-none transition-colors duration-300 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed w-full md:w-auto"
                >
                  <span className="relative z-10">{isSubmitting ? 'Submitting...' : 'Create Professional Profile'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
        </>
        )}
      </main>
    </div>
  );
};

export default Profile;