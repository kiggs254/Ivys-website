import React from 'react';
import { EXPERIENCES } from '../constants';
import { Calendar, Building2 } from 'lucide-react';

const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-primary-500 rounded-full"></div>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <div key={exp.id} className={`relative flex flex-col md:flex-row gap-8 items-center ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-slate-900 transform -translate-x-[7px] md:-translate-x-1/2 z-10"></div>

                {/* Content Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <div className={`p-6 md:p-8 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-primary-500/30 transition-colors backdrop-blur-sm ${
                    index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                  }`}>
                    <div className="flex flex-col gap-2 mb-4">
                      <span className="inline-flex items-center gap-2 text-primary-400 text-sm font-semibold tracking-wide uppercase">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <Building2 size={14} />
                        {exp.company}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-primary-500/50 rounded-full flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;