import React from 'react';

const features = [
  {
    title: 'Verified Professionals',
    description: 'Every artisan on our platform undergoes a rigorous vetting process to ensure top-tier quality and reliability.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    ),
  },
  {
    title: 'Fast & Reliable',
    description: 'Get matched with skilled local professionals in minutes, ready to tackle your projects promptly.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
    ),
  },
  {
    title: 'Secure Payments',
    description: 'Transactions are protected with state-of-the-art encryption, ensuring your money is always safe.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
    ),
  }
];

function Features() {
  return (
    <section className="relative py-24 bg-white overflow-hidden" id="features">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 opacity-5 transform rotate-45 translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-blue-600 opacity-5 transform -rotate-12 -translate-x-40 translate-y-40"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-blue-100 transform rotate-45 opacity-50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fadeInUp">
          <span className="inline-block py-1 px-4 border-2 border-blue-600 text-sm font-bold text-blue-600 uppercase tracking-widest mb-6">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6 uppercase">
            Elevating your <span className="text-blue-600">experience</span>
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
            Discover the core benefits that set our platform apart, connecting you with top-tier artisans effortlessly and securely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
          {features.map((feature, index) => (
             <div 
              key={index} 
              className={`group relative bg-white p-10 lg:p-14 border ${index !== 2 ? 'md:border-r-0' : ''} border-gray-200 hover:border-blue-600 hover:bg-blue-600 hover:shadow-2xl transition-all duration-300 animate-fadeInUp overflow-hidden`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Internal decorative shape */}
              <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-blue-500 opacity-0 group-hover:opacity-60 transform rotate-45 scale-0 group-hover:scale-100 transition-all duration-700 pointer-events-none"></div>

              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 border border-blue-100 text-blue-600 mb-8 group-hover:bg-white group-hover:border-transparent transition-colors duration-300">
                  {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide group-hover:text-white transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed font-medium group-hover:text-blue-50 transition-colors duration-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
