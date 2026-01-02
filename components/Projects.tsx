import React, { useState } from 'react';
import { CASE_STUDIES } from '../constants';
import { ExternalLink, ArrowRight, X, Layers, Database, Map as MapIcon, BarChart3, Activity } from 'lucide-react';
import { CaseStudy } from '../types';

const CaseStudies: React.FC = () => {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="py-24 bg-slate-900 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Case Studies</h2>
            <div className="w-20 h-1 bg-primary-500 rounded-full"></div>
          </div>
          <p className="text-slate-400 max-w-md text-sm md:text-right">
            Deep dives into applied epidemiology, spatial analysis, and health systems strengthening.
          </p>
        </div>

        {/* Grid View */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((study, index) => (
            <div 
              key={study.id}
              onClick={() => setActiveStudy(study)}
              className="group relative bg-slate-950 border border-slate-800 rounded-3xl p-8 hover:border-primary-500/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer overflow-hidden"
            >
              {/* Abstract hover background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-900/0 to-primary-900/0 group-hover:from-primary-900/10 group-hover:to-transparent transition-all duration-500"></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="p-3 bg-slate-900 rounded-2xl group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300 text-slate-400 border border-slate-800 group-hover:border-primary-500">
                    <Layers size={24} />
                  </div>
                  <div className="p-2 text-slate-600 group-hover:text-primary-400 transition-colors">
                    <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                  </div>
                </div>

                <div className="space-y-4">
                    <div className="text-xs font-bold text-primary-500 tracking-widest uppercase">
                        {study.role}
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary-100 transition-colors font-display leading-tight">
                        {study.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                        {study.summary}
                    </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-8">
                    {study.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-900 rounded-full text-xs text-slate-500 border border-slate-800 group-hover:border-slate-700 transition-colors">
                        {tag}
                    </span>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Screen Overlay "Landing Page" */}
      {activeStudy && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950 animate-fade-in">
          {/* Close Button */}
          <button 
            onClick={() => setActiveStudy(null)}
            className="fixed top-6 right-6 z-50 p-3 bg-slate-900/80 backdrop-blur-md rounded-full text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700 transition-all hover:rotate-90"
          >
            <X size={24} />
          </button>

          {/* Hero Header for Case Study */}
          <div className="relative h-[60vh] flex items-end pb-16 overflow-hidden">
             {/* Dynamic Gradient Background based on index or ID could go here, keeping it consistent for now */}
             <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 opacity-90 z-10"></div>
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/40 via-slate-950 to-slate-950 z-0"></div>
             {/* Grid Pattern */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 z-0"></div>

             <div className="container mx-auto px-6 relative z-20">
                <div className="flex flex-col gap-6 max-w-4xl">
                    <div className="flex flex-wrap gap-3">
                        {activeStudy.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-primary-500/10 border border-primary-500/20 text-primary-300 rounded-full text-xs font-medium uppercase tracking-wider">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
                        {activeStudy.title}
                    </h1>
                    <p className="text-xl text-slate-300 font-light leading-relaxed border-l-4 border-primary-500 pl-6">
                        {activeStudy.summary}
                    </p>
                </div>
             </div>
          </div>

          {/* Content Body */}
          <div className="container mx-auto px-6 py-16">
            <div className="flex flex-col lg:flex-row gap-16">
                
                {/* Left Column: Narrative */}
                <div className="lg:w-2/3 space-y-16">
                    
                    {/* Context & Problem */}
                    <section className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <div className="flex items-center gap-3 mb-6">
                            <Activity className="text-primary-500" />
                            <h2 className="text-2xl font-display font-bold text-white">Context & Problem</h2>
                        </div>
                        <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
                            <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                                {activeStudy.details.context}
                            </p>
                            <div className="bg-slate-950 p-6 rounded-xl border-l-2 border-orange-500">
                                <h4 className="text-orange-400 text-sm font-bold uppercase mb-2">Research Question</h4>
                                <p className="text-white italic font-serif text-lg">"{activeStudy.details.question}"</p>
                            </div>
                        </div>
                    </section>

                    {/* Approach & Methodology */}
                    <section className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="flex items-center gap-3 mb-6">
                            <Database className="text-primary-500" />
                            <h2 className="text-2xl font-display font-bold text-white">Approach</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Study Design</h3>
                                <p className="text-slate-200">{activeStudy.details.approach.design}</p>
                            </div>
                            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Framework (SEM)</h3>
                                <ul className="space-y-2">
                                    {activeStudy.details.approach.framework.map((fw, i) => (
                                        <li key={i} className="flex gap-2 text-sm text-slate-300">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5"></div>
                                            {fw}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 md:col-span-2">
                                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Methods & Analysis</h3>
                                <div className="flex flex-wrap gap-2">
                                    {activeStudy.details.approach.methods.map((method, i) => (
                                        <span key={i} className="px-3 py-1.5 bg-slate-800 text-slate-200 text-sm rounded-lg border border-slate-700">
                                            {method}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Visual Artifacts */}
                    <section className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                         <div className="flex items-center gap-3 mb-6">
                            <MapIcon className="text-primary-500" />
                            <h2 className="text-2xl font-display font-bold text-white">Artifacts & Visuals</h2>
                        </div>
                        
                        {/* TB Prevention Specific Visuals */}
                        {activeStudy.id === 'tb-prevention' ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* Visual 1: Spatial Autocorrelation (Moran's I) */}
                            <div className="bg-white rounded-2xl border border-slate-200 p-4 overflow-hidden">
                              <h4 className="text-slate-800 text-sm font-bold uppercase tracking-wider mb-4 text-center">Spatial Autocorrelation Report</h4>
                              <div className="relative aspect-square md:aspect-[4/3] w-full">
                                <img 
                                  src="https://i.ibb.co/jPG1BKWC/Whats-App-Image-2025-12-01-at-11-25-18-PM.jpg" 
                                  alt="Spatial Autocorrelation Report (Moran's I)" 
                                  className="w-full h-full object-contain rounded-lg"
                                />
                              </div>
                            </div>

                            {/* Visual 2: Kenya TPT Map */}
                            <div className="bg-white rounded-2xl border border-slate-200 p-4 overflow-hidden flex flex-col">
                              <h4 className="text-slate-800 text-sm font-bold uppercase tracking-wider mb-2 text-center">TPT Uptake Proportions (%)</h4>
                              <div className="flex-1 relative w-full aspect-square md:aspect-[4/3] flex items-center justify-center rounded-lg">
                                <img 
                                  src="https://i.ibb.co/JWB708pD/Whats-App-Image-2025-12-01-at-8-35-17-PM.jpg" 
                                  alt="Kenya TPT Uptake Map" 
                                  className="w-full h-full object-contain rounded-lg"
                                />
                              </div>
                            </div>

                          </div>
                        ) : (
                          // Fallback generic visuals for other case studies
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Mock Visual 1 */}
                            <div className="aspect-square bg-slate-900 rounded-2xl border border-slate-800 relative overflow-hidden group">
                                <div className="absolute inset-0 p-6">
                                    <div className="w-full h-full opacity-50 relative">
                                        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-emerald-500/20 rounded-full blur-xl"></div>
                                        <div className="grid grid-cols-6 grid-rows-6 gap-1 h-full w-full">
                                            {Array.from({ length: 36 }).map((_, i) => (
                                                <div 
                                                    key={i} 
                                                    className={`rounded-sm transition-all duration-1000 ${Math.random() > 0.6 ? 'bg-primary-500/40' : 'bg-slate-800/40'}`}
                                                    style={{ opacity: Math.random() }}
                                                ></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-950 to-transparent">
                                    <p className="text-white font-medium text-sm">Data Visualization Mockup</p>
                                </div>
                            </div>

                            {/* Mock Visual 2 */}
                            <div className="aspect-square bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col justify-center">
                                <h4 className="text-xs text-slate-500 uppercase tracking-widest mb-6 text-center">Impact Metrics</h4>
                                <div className="space-y-6">
                                    {[1.2, 0.8, 1.5, 2.1].map((val, i) => (
                                        <div key={i} className="relative h-6 flex items-center">
                                            <div className="absolute left-1/2 h-full w-px bg-slate-700"></div>
                                            <div 
                                                className="absolute h-2 bg-primary-500 rounded-full"
                                                style={{ 
                                                    left: `${(val / 3) * 100}%`, 
                                                    width: `${Math.random() * 20 + 10}px`,
                                                    transform: 'translateX(-50%)'
                                                }}
                                            ></div>
                                            <div 
                                                className="absolute w-3 h-3 bg-white border-2 border-primary-500 rounded-full z-10"
                                                style={{ left: `${(val / 3) * 100}%`, transform: 'translateX(-50%)' }}
                                            ></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                          </div>
                        )}
                    </section>
                </div>

                {/* Right Column: Sticky Stats & Tools */}
                <div className="lg:w-1/3">
                    <div className="sticky top-24 space-y-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                        
                        {/* Key Insights */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl shadow-black/50">
                            <h3 className="flex items-center gap-2 text-white font-bold mb-6">
                                <BarChart3 size={18} className="text-primary-400" />
                                Key Insights
                            </h3>
                            <ul className="space-y-4">
                                {activeStudy.details.insights.map((insight, i) => (
                                    <li key={i} className="text-sm text-slate-300 border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                                        {insight}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Outcomes */}
                        <div className="bg-gradient-to-br from-primary-900/20 to-slate-900 border border-primary-500/20 rounded-2xl p-6">
                            <h3 className="text-primary-100 font-bold mb-4">Impact & Outcome</h3>
                            <ul className="space-y-3">
                                {activeStudy.details.outcome.map((out, i) => (
                                    <li key={i} className="flex gap-2 text-sm text-primary-200/80">
                                        <span className="mt-1.5 w-1 h-1 bg-primary-400 rounded-full flex-shrink-0"></span>
                                        {out}
                                    </li>
                                ))}
                            </ul>
                        </div>

                         {/* Tools Used */}
                         <div>
                            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-4">Tools & Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {activeStudy.details.approach.tools.map((tool, i) => (
                                    <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-md">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                         </div>

                        {activeStudy.link && (
                            <a 
                                href={activeStudy.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                            >
                                <ExternalLink size={18} />
                                View Publication
                            </a>
                        )}

                    </div>
                </div>

            </div>
          </div>

        </div>
      )}
    </section>
  );
};

export default CaseStudies;