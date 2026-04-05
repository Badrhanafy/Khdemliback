// Hero.jsx – Modernized version with enhanced layout, quote styling, buttons, and SVG background shapes
import { ArrowRight, CheckCircle, Sparkles, Star } from 'lucide-react';
import worker from "../assets/images/worker.jpg";

const Hero = () => {
  return (
    <section className="relative z-20 bg-gradient-to-br from-white via-gray-50 to-white h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] flex items-center">
      
      {/* SVG Background Shapes */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
        {/* Floating gradient blob 1 */}
        <svg className="absolute top-20 left-0 w-96 h-96 text-blue-100/30" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" d="M69.5,-63.4C86.9,-47.2,95.5,-23.6,93.6,-2.4C91.7,18.9,79.3,37.8,61.9,52.4C44.5,67,22.3,77.3,-1.3,78.6C-24.9,79.9,-49.8,72.2,-67.3,57.6C-84.8,43,-94.9,21.5,-94.7,-0.1C-94.5,-21.7,-84,-43.4,-66.5,-59.6C-49,-75.8,-24.5,-86.5,-1.2,-85.3C22.1,-84.1,52.1,-79.6,69.5,-63.4Z" transform="translate(100 100)" />
        </svg>
        
        {/* Floating gradient blob 2 */}
        <svg className="absolute bottom-10 right-0 w-80 h-80 text-indigo-100/30" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="currentColor" d="M45.7,-58.4C58.4,-47.6,67.1,-30.9,71.3,-13.5C75.5,3.9,75.2,22,67.7,36.3C60.2,50.6,45.5,61.1,28.9,66.7C12.3,72.3,-6.1,73,-23.2,67.7C-40.3,62.4,-56.1,51.1,-65.2,35.8C-74.3,20.5,-76.7,1.2,-72.1,-16.2C-67.5,-33.6,-55.9,-49.1,-41.5,-59.9C-27.1,-70.7,-9.9,-76.8,6.3,-74.9C22.5,-73,32.9,-69.2,45.7,-58.4Z" transform="translate(100 100)" />
        </svg>

        {/* Abstract grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Decorative dots */}
        <svg className="absolute top-1/3 right-10 w-24 h-24 text-gray-400/20" viewBox="0 0 100 100">
          <circle cx="10" cy="10" r="2" fill="currentColor"/>
          <circle cx="30" cy="20" r="1.5" fill="currentColor"/>
          <circle cx="50" cy="10" r="2.5" fill="currentColor"/>
          <circle cx="70" cy="30" r="1" fill="currentColor"/>
          <circle cx="20" cy="40" r="2" fill="currentColor"/>
          <circle cx="80" cy="50" r="1.5" fill="currentColor"/>
          <circle cx="40" cy="70" r="2" fill="currentColor"/>
          <circle cx="60" cy="80" r="1" fill="currentColor"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column – enhanced with modern styling */}
          <div className="space-y-6 animate-slideInRight">
           

            {/* Enhanced Heading with modern typography */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.1]">
              Turn your craft into{' '}
              <span className="relative inline-block">
                <span className="absolute inset-x-0 bottom-3 h-4 bg-gradient-to-r from-blue-200 to-indigo-200 -z-10 transform -rotate-1"></span>
                <span className="relative">opportunity</span>
              </span>
              <br />
              with{' '}
              <span className="relative inline-flex">
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 blur-2xl opacity-50"></span>
                <span className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text font-black">Khdemli</span>
              </span>
            </h1>

            {/* Enhanced description */}
            <p className="text-lg text-gray-600 max-w-md leading-relaxed">
              Join Morocco's premium platform for artisans. Create your profile, showcase your work, and connect with local clients instantly.
            </p>

           

            {/* Modern CTA Buttons with enhanced styling */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/artisan/signup"
                className="group relative inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25"
              >
                {/* Animated gradient background */}
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:from-blue-700 group-hover:to-indigo-700 transition-colors duration-300"></span>
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 blur opacity-50 group-hover:opacity-75 transition-opacity"></span>
                <span className="relative flex items-center">
                  Start now
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
              </a>
              <a
                href="/how-it-works"
                className="group relative inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-gray-700 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl hover:border-gray-900 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <span className="relative">Learn more</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </div>
          </div>

          {/* Right Column – Modernized image and quote section */}
          <div className="relative flex justify-center mt-8 lg:mt-0">
            {/* Main image with modern frame and effects */}
            <div className="relative group">
              {/* Decorative rings behind image */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-200/30 to-indigo-200/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-100/50 to-indigo-100/50 rounded-xl"></div>
              
              {/* Image container with modern styling */}
              <div className="relative w-80 h-96 md:w-[28rem] md:h-[32rem] rounded-2xl overflow-hidden shadow-2xl animate-revealRightToLeft">
                <img
                  src={worker}
                  alt="Moroccan artisan"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Modern Floating Quote Card - Enhanced design */}
            <div 
              className="absolute -bottom-6 -left-4 sm:-left-10 bg-white/90 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-5 max-w-[260px] animate-slideInRight hover:shadow-3xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: '0.8s', animationFillMode: 'both' }}
            >
              <div className="relative z-10">
                {/* Modern decorative quote mark */}
                <div className="absolute -top-4 -left-3 text-gradient opacity-80">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 11H6C6 8.79 7.79 7 10 7V5C6.13 5 3 8.13 3 12V15H10V11Z" fill="url(#quoteGradient)"/>
                    <path d="M21 11H17C17 8.79 18.79 7 21 7V5C17.13 5 14 8.13 14 12V15H21V11Z" fill="url(#quoteGradient2)"/>
                    <defs>
                      <linearGradient id="quoteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3B82F6"/>
                        <stop offset="100%" stopColor="#8B5CF6"/>
                      </linearGradient>
                      <linearGradient id="quoteGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366F1"/>
                        <stop offset="100%" stopColor="#A855F7"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                
                {/* Enhanced quote text */}
                <p className="text-sm text-gray-800 font-medium italic leading-relaxed relative z-20 mb-4 pl-2">
                  "Khdemli transformed my craft into a business. A true game changer."
                </p>
                
                {/* Divider with dot accent */}
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100/80">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center shadow-md">
                      <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text font-extrabold text-sm">M</span>
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Mohamed Benali</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] text-gray-500 font-semibold ml-1">5.0</span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-semibold tracking-wide uppercase mt-1">Master Artisan • 8+ Years</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modern floating badge - additional element */}
            <div className="absolute -top-4 -right-2 sm:-right-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-white/50 animate-float">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-gray-800">2,500+ Artisans</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out forwards;
        }
        @keyframes revealRightToLeft {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-revealRightToLeft {
          animation: revealRightToLeft 0.7s ease-out forwards;
        }
        .text-gradient {
          background: linear-gradient(135deg, #3B82F6, #8B5CF6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
      `}</style>
    </section>
  );
};

export default Hero;