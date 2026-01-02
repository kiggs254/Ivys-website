import React from 'react';
import { IMPACT_METRICS, KEY_GAINS, HERO_DATA } from '../constants';
import { Trophy, Target, TrendingUp, CheckCircle2 } from 'lucide-react';

const Impact: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 border-y border-slate-900 relative">
      <div className="container mx-auto px-6">
        
        {/* Unique Value Statement */}
        <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-primary-500 uppercase tracking-widest mb-4">Unique Value</h2>
            <p className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
                "{HERO_DATA.valueStatement}"
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {IMPACT_METRICS.map((metric, idx) => (
                    <div key={idx} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-primary-500/30 transition-colors">
                        <div className="flex items-start justify-between mb-4">
                            <h3 className="text-slate-400 text-sm font-semibold uppercase">{metric.label}</h3>
                            <Target className="text-primary-500 w-5 h-5" />
                        </div>
                        <div className="text-4xl font-bold text-white mb-2">{metric.value}</div>
                        {metric.description && (
                            <p className="text-sm text-slate-500">{metric.description}</p>
                        )}
                    </div>
                ))}
            </div>

            {/* Key Gains & Software */}
            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-900/10 rounded-full blur-3xl"></div>
                
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
                    <TrendingUp className="text-primary-400" />
                    Key Analytical Gains
                </h3>

                <ul className="space-y-6 relative z-10">
                    {KEY_GAINS.map((gain, i) => (
                        <li key={i} className="flex gap-4 items-start">
                            <div className="bg-emerald-500/10 p-1 rounded-full mt-1">
                                <CheckCircle2 size={16} className="text-emerald-400" />
                            </div>
                            <span className="text-slate-300 text-lg leading-snug">{gain}</span>
                        </li>
                    ))}
                </ul>

                <div className="mt-10 pt-8 border-t border-slate-800 relative z-10">
                     <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-4">Software Proficiency</p>
                     <div className="flex flex-wrap gap-2">
                        {['Stata', 'R', 'SPSS', 'ArcGIS'].map(sw => (
                            <span key={sw} className="px-4 py-2 bg-slate-950 border border-slate-700 rounded-lg text-slate-200 font-medium">
                                {sw}
                            </span>
                        ))}
                     </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Impact;