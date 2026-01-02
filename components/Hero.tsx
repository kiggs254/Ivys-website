import React from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO, HERO_DATA } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden pt-20 md:pt-0">
      {/* Abstract Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary-900/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-blue-900/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-1/2 left-1/4 w-3/4 h-3/4 bg-emerald-900/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.9)_2px,transparent_2px),linear-gradient(90deg,rgba(15,23,42,0.9)_2px,transparent_2px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content - Left Side */}
          <div className="flex-1 text-center lg:text-left pt-8 lg:pt-0">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium animate-fade-in opacity-0" style={{ animationDelay: '0.1s' }}>
              {HERO_DATA.subtitle}
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white animate-slide-up opacity-0" style={{ animationDelay: '0.2s' }}>
              Ivy <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Muchibi</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed animate-slide-up opacity-0" style={{ animationDelay: '0.3s' }}>
              {HERO_DATA.description}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8 animate-slide-up opacity-0" style={{ animationDelay: '0.35s' }}>
               {HERO_DATA.coreFocus.map(focus => (
                 <span key={focus} className="px-3 py-1 bg-slate-800/80 border border-slate-700 text-slate-300 text-xs rounded-lg">
                   {focus}
                 </span>
               ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slide-up opacity-0" style={{ animationDelay: '0.4s' }}>
              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                className="px-8 py-3.5 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/20 flex items-center gap-2"
              >
                <Mail size={18} />
                Contact Me
              </a>
              <a 
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-semibold border border-slate-700 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Image Content - Right Side */}
          <div className="flex-1 relative flex justify-center lg:justify-end animate-fade-in opacity-0" style={{ animationDelay: '0.3s' }}>
             
             {/* Glowing Aura Behind Image */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] bg-primary-500/20 rounded-full blur-[80px] animate-pulse"></div>
             
             {/* Decorative Circle */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] lg:w-[420px] lg:h-[420px] border border-primary-500/20 rounded-full animate-[spin_10s_linear_infinite]"></div>

             {/* The Portrait */}
             <div className="relative z-10 w-[300px] lg:w-[450px] animate-float">
                <img 
                  src="https://i.ibb.co/MLhxM5X/Whats-App-Image-2025-12-01-at-8-53-15-PM-Edited.png" 
                  alt="Ivy Muchibi" 
                  className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(20,184,166,0.3)] [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
                />
             </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-slate-500 hidden md:block">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};

export default Hero;