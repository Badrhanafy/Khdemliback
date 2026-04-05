import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Contact = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    message: ''
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email
      }));
    }
  }, [user]);



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add form submission logic here
    console.log("Form data submitted:", formData);
  };

  return (
    <section className="relative py-24 bg-gray-50 overflow-hidden" id="contact">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 mix-blend-multiply filter blur-3xl opacity-30 transform translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-indigo-200 mix-blend-multiply filter blur-3xl opacity-30 transform -translate-x-1/2 translate-y-1/2 rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column: Title & Description */}
          <div className="animate-slideInRight">
            <span className="inline-block py-1 px-4 border-2 border-blue-600 text-sm font-bold text-blue-600 uppercase tracking-widest mb-6 bg-blue-50/50 backdrop-blur-sm">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.1] mb-6 uppercase">
              Let's craft your <br className="hidden md:block" />
              <span className="relative inline-flex mt-2">
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 blur-xl opacity-20"></span>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">success</span>
              </span>
              {' '}story.
            </h2>
            <div className="w-24 h-1 bg-blue-600 mb-8"></div>
            <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed max-w-lg">
              Have questions or need assistance? Reach out to our team. We're here to help artisans like you connect with the perfect opportunities.
            </p>
          </div>

          {/* Right Column: Contact Form */}
          <div className="relative mt-8 lg:mt-0 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
            {/* Brutalist Frame behind the form */}
            <div className="absolute top-4 -right-4 w-full h-full border-2 border-gray-200 bg-transparent -z-10 hidden md:block"></div>
            <div className="absolute -top-4 left-4 w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 -z-20 hidden md:block"></div>

            <div className="bg-white border hover:border-blue-200 p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-none relative z-10">
              <form onSubmit={handleSubmit} className="space-y-10">

                <div className={`relative group pb-2 ${user ? 'pointer-events-none opacity-70' : ''}`}>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    readOnly={!!user}
                    className="peer w-full px-0 py-2 bg-transparent border-0 border-b-2 border-gray-200 text-gray-900 text-lg font-bold placeholder-transparent focus:outline-none focus:ring-0 focus:border-blue-600 transition-colors"
                    placeholder="Your Full Name"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-0 -top-5 text-blue-600 text-sm font-bold transition-all duration-300 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-lg peer-placeholder-shown:top-2 peer-placeholder-shown:font-medium peer-focus:-top-5 peer-focus:text-sm peer-focus:text-blue-600 peer-focus:font-bold cursor-text"
                  >
                    Your Full Name
                  </label>
                </div>

                <div className={`relative group pb-2 ${user ? 'pointer-events-none opacity-70' : ''}`}>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    className="peer w-full px-0 py-2 bg-transparent border-0 border-b-2 border-gray-200 text-gray-900 text-lg font-bold placeholder-transparent focus:outline-none focus:ring-0 focus:border-blue-600 transition-colors"
                    readOnly={!!user}
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-0 -top-5 text-blue-600 text-sm font-bold transition-all duration-300 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-lg peer-placeholder-shown:top-2 peer-placeholder-shown:font-medium peer-focus:-top-5 peer-focus:text-sm peer-focus:text-blue-600 peer-focus:font-bold cursor-text"
                  >
                    Email Address
                  </label>
                </div>

                <div className="relative group pb-2">
                  <textarea
                    name="message"
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="3"
                    className="peer w-full px-0 py-2 bg-transparent border-0 border-b-2 border-gray-200 text-gray-900 text-lg font-bold placeholder-transparent focus:outline-none focus:ring-0 focus:border-blue-600 transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                  <label
                    htmlFor="message"
                    className="absolute left-0 -top-5 text-blue-600 text-sm font-bold transition-all duration-300 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-lg peer-placeholder-shown:top-2 peer-placeholder-shown:font-medium peer-focus:-top-5 peer-focus:text-sm peer-focus:text-blue-600 peer-focus:font-bold cursor-text"
                  >
                    How can we help you?
                  </label>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="group w-full relative inline-flex items-center justify-center px-8 py-5 text-sm font-bold text-white rounded-none overflow-hidden transition-all duration-300 border border-blue-700"
                  >
                    <span className="absolute inset-0 bg-blue-600 group-hover:bg-blue-700 transition-colors duration-300"></span>
                    <span className="relative flex items-center gap-2 tracking-wider uppercase">
                      Send Message
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
