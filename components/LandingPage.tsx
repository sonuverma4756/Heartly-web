import React, { useEffect, useRef, useState } from 'react';
import { 
  Download, 
  Mic, 
  Headphones, 
  Gift, 
  ShieldCheck, 
  Smartphone, 
  ChevronRight, 
  Globe, 
  Twitter, 
  Instagram, 
  Menu, 
  X,
  Lock
} from 'lucide-react';
import { ApkConfig } from '../types';

// --- Types ---
interface LandingPageProps {
  onEnterApp: () => void;
  onAdminClick: () => void;
  apkConfig: ApkConfig;
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

// --- Helper Components ---

const RevealOnScroll: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </div>
  );
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => (
  <RevealOnScroll className={`h-full delay-[${delay}ms]`}>
    <div className="glass-card group relative p-8 rounded-3xl h-full hover:border-violet-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)]">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-fuchsia-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center mb-6 shadow-lg shadow-violet-900/20 group-hover:scale-110 transition-transform duration-300">
          <div className="text-white">
            {icon}
          </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </div>
  </RevealOnScroll>
);

const PhoneMockup = () => (
  <div className="relative mx-auto w-[300px] h-[600px] bg-black rounded-[3rem] border-8 border-gray-900 shadow-2xl overflow-hidden animate-float">
    {/* Dynamic Island / Notch */}
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-6 bg-black rounded-b-xl z-20"></div>
    
    {/* Screen Content */}
    <div className="w-full h-full bg-[#0a0a0f] flex flex-col relative overflow-hidden">
        
        {/* Mockup Header */}
        <div className="p-6 pt-10 flex justify-between items-center z-10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
            <div className="flex space-x-2">
                <div className="w-20 h-8 rounded-full bg-white/10"></div>
            </div>
        </div>

        {/* Live Audio Room Mockup */}
        <div className="px-6 space-y-4 z-10">
            <div className="w-3/4 h-8 bg-white/10 rounded-lg animate-pulse"></div>
            <div className="grid grid-cols-2 gap-3 mt-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-square rounded-2xl bg-white/5 border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
                         <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600/40 to-fuchsia-600/40 mb-2"></div>
                         <div className="w-12 h-2 bg-white/20 rounded-full"></div>
                         {i === 1 && <div className="absolute bottom-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>}
                    </div>
                ))}
            </div>
        </div>

        {/* Chat Bubbles */}
        <div className="mt-auto p-6 space-y-3 z-10 mb-8">
             <div className="flex items-end space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                <div className="bg-white/10 p-3 rounded-2xl rounded-bl-none text-xs text-gray-300 max-w-[70%]">
                    Can you sing that song again? 🎵
                </div>
             </div>
             <div className="flex items-end space-x-2 justify-end">
                <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 p-3 rounded-2xl rounded-br-none text-xs text-white max-w-[70%] shadow-lg shadow-violet-900/20">
                    Sure! Sending a gift first? 😉
                </div>
                <div className="w-8 h-8 rounded-full bg-fuchsia-600"></div>
             </div>
        </div>

        {/* Ambient Glow inside Phone */}
        <div className="absolute top-1/4 left-0 w-full h-1/2 bg-violet-600/20 blur-[60px]"></div>
    </div>
  </div>
);

// --- Main Component ---

const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp, onAdminClick, apkConfig }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Custom Scroll Handler to account for sticky header
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false); // Close mobile menu if open
    
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header (20 * 4 = 80px) plus some padding
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white selection:bg-fuchsia-500/30 overflow-hidden relative">
      
      {/* --- Ambient Background Orbs --- */}
      <div className="fixed top-[-10%] left-[-10%] w-[600px] h-[600px] bg-violet-800/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-800/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="fixed top-[40%] left-[30%] w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse" />

      {/* --- Navbar --- */}
      <nav className="fixed top-0 w-full z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20">
                <Mic className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">Heartly<span className="text-violet-400">Voice</span></span>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a 
                href="#features" 
                onClick={(e) => scrollToSection(e, 'features')}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                Features
              </a>
              <a 
                href="#about" 
                onClick={(e) => scrollToSection(e, 'about')}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                How it Works
              </a>
              {/* Login / Web App button removed */}
              <button 
                onClick={() => window.open(apkConfig.url, '_blank')}
                className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-gray-200 transition-all flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Download v{apkConfig.version}</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-nav border-t border-white/5 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a 
                href="#features" 
                onClick={(e) => scrollToSection(e, 'features')} 
                className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
              >
                Features
              </a>
              <a 
                href="#about" 
                onClick={(e) => scrollToSection(e, 'about')} 
                className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
              >
                How it Works
              </a>
              {/* Login button removed */}
              <button 
                onClick={() => window.open(apkConfig.url, '_blank')}
                className="w-full mt-4 bg-violet-600 text-white px-3 py-3 rounded-lg text-base font-bold text-center"
              >
                Download v{apkConfig.version}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-visible">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="text-center lg:text-left z-10">
            <div className="inline-block px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold tracking-wide uppercase mb-6 animate-pulse">
              Version {apkConfig.version} is Live
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Connect. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-white">
                Speak. Vibe.
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              The ultimate social voice platform. Join immersive audio rooms, connect with private listeners, and express yourself with live gifts. Your voice, your world.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => window.open(apkConfig.url, '_blank')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full text-white font-bold text-lg hover:shadow-[0_0_40px_rgba(124,58,237,0.5)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-3"
              >
                <Smartphone className="w-6 h-6" />
                <span>Download APK</span>
              </button>
              {/* Open Web App button removed */}
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500">
               <div className="flex items-center space-x-2">
                 <ShieldCheck className="w-4 h-4 text-emerald-400" />
                 <span>Secure & Encrypted</span>
               </div>
               <div className="flex items-center space-x-2">
                 <Globe className="w-4 h-4 text-blue-400" />
                 <span>Global Community</span>
               </div>
            </div>
          </div>

          <div className="relative lg:h-[700px] flex items-center justify-center">
            {/* Decor elements behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-full blur-[80px] opacity-40 animate-pulse"></div>
            <PhoneMockup />
            
            {/* Floating Cards - Decorations */}
            <div className="absolute top-20 right-0 glass-card p-4 rounded-2xl flex items-center space-x-3 animate-float-delayed hidden md:flex">
               <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-black" />
               </div>
               <div>
                  <div className="text-sm font-bold">New Room Created</div>
                  <div className="text-xs text-green-400">Join "Late Night Vibes"</div>
               </div>
            </div>

            <div className="absolute bottom-40 left-0 glass-card p-4 rounded-2xl flex items-center space-x-3 animate-float hidden md:flex">
               <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center">
                  <Gift className="w-5 h-5 text-black" />
               </div>
               <div>
                  <div className="text-sm font-bold">Gift Received!</div>
                  <div className="text-xs text-yellow-400">+500 Coins</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Stats Section --- */}
      <section className="py-10 border-y border-white/5 bg-white/[0.01] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                  { label: "Active Users", value: "50K+" },
                  { label: "Voice Rooms", value: "1.2K+" },
                  { label: "Daily Minutes", value: "1M+" },
                  { label: "Countries", value: "45+" },
                ].map((stat, idx) => (
                    <div key={idx}>
                        <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- Features Grid --- */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything you need to <span className="text-violet-400">connect</span>.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Packed with premium features designed to make your social interactions seamless, fun, and secure.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<Mic className="w-6 h-6" />}
              title="Voice Rooms"
              description="Drop into public audio rooms. Host your own talk show, singing competition, or casual hangout."
              delay={0}
            />
            <FeatureCard 
              icon={<Headphones className="w-6 h-6" />}
              title="1-on-1 Listeners"
              description="Need to vent? Connect privately with paid listeners for advice, comfort, or just good company."
              delay={100}
            />
            <FeatureCard 
              icon={<Gift className="w-6 h-6" />}
              title="Live Gifting"
              description="Support your favorite creators with animated virtual gifts. Convert received gifts into real rewards."
              delay={200}
            />
             <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Secure Chat"
              description="End-to-end encrypted messaging ensures your private conversations stay private. Always."
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* --- How it works / Showcase --- */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card rounded-[3rem] p-8 md:p-16 relative overflow-hidden border border-white/10">
                 {/* Background Glow */}
                 <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fuchsia-600/20 rounded-full blur-[100px] pointer-events-none"></div>

                 <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                     <RevealOnScroll>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple. Intuitive. <br/>Beautiful.</h2>
                        <ul className="space-y-6">
                            {[
                                { title: "Create Profile", desc: "Set up your avatar and bio in seconds." },
                                { title: "Find a Room", desc: "Browse trending topics or search for specific interests." },
                                { title: "Start Talking", desc: "Jump on stage or listen from the audience. It's up to you." }
                            ].map((step, idx) => (
                                <li key={idx} className="flex items-start space-x-4 group">
                                    <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-sm font-bold group-hover:bg-violet-600 transition-colors">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-white">{step.title}</h4>
                                        <p className="text-gray-400 text-sm">{step.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                     </RevealOnScroll>
                     
                     <RevealOnScroll className="relative flex justify-center">
                         {/* Abstract UI representation */}
                         <div className="relative w-full max-w-md aspect-square bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-white/10 shadow-2xl p-6 flex flex-col items-center justify-center">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                             <div className="w-24 h-24 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 animate-pulse flex items-center justify-center mb-6">
                                <Mic className="w-10 h-10 text-white" />
                             </div>
                             <div className="space-y-3 w-full max-w-[200px]">
                                 <div className="h-2 bg-gray-700 rounded-full w-full"></div>
                                 <div className="h-2 bg-gray-800 rounded-full w-2/3 mx-auto"></div>
                             </div>
                             <div className="mt-8 flex space-x-4">
                                 <div className="w-10 h-10 rounded-full bg-gray-800 animate-bounce delay-75"></div>
                                 <div className="w-10 h-10 rounded-full bg-gray-800 animate-bounce delay-150"></div>
                                 <div className="w-10 h-10 rounded-full bg-gray-800 animate-bounce delay-300"></div>
                             </div>
                         </div>
                     </RevealOnScroll>
                 </div>
            </div>
        </div>
      </section>

      {/* --- Download CTA --- */}
      <section className="py-24 relative text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-violet-900/20 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to find your voice?</h2>
            <p className="text-xl text-gray-400 mb-10">Join thousands of users connecting every day on Heartly Voice.</p>
            <button 
                onClick={() => window.open(apkConfig.url, '_blank')}
                className="group relative inline-flex items-center justify-center px-8 py-5 text-lg font-bold text-white transition-all duration-200 bg-white/5 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            >
                <div className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-r from-transparent via-transparent to-transparent"></div>
                <div className="absolute top-0 left-0 w-full h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-100 group-hover:opacity-90 shadow-[0_0_30px_rgba(192,38,211,0.5)]"></div>
                <div className="relative flex items-center space-x-3">
                    <Download className="w-6 h-6" />
                    <span>Download v{apkConfig.version}</span>
                </div>
            </button>
            <p className="mt-4 text-sm text-gray-500">Requires Android 8.0+</p>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="border-t border-white/10 bg-black/40 pt-16 pb-8">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <div className="flex items-center space-x-2 mb-4 md:mb-0">
                    <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-lg flex items-center justify-center">
                        <Mic className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold">Heartly Voice</span>
                </div>
                <div className="flex space-x-6">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5"/></a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5"/></a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Globe className="w-5 h-5"/></a>
                </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 border-t border-white/5 pt-8">
                <p>&copy; {new Date().getFullYear()} Heartly Voice. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0 items-center">
                    <a href="#" className="hover:text-gray-300">Privacy Policy</a>
                    <a href="#" className="hover:text-gray-300">Terms of Service</a>
                    <button onClick={onAdminClick} className="flex items-center space-x-1 text-gray-700 hover:text-gray-500 transition-colors">
                        <Lock className="w-3 h-3" />
                        <span>Admin</span>
                    </button>
                </div>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default LandingPage;