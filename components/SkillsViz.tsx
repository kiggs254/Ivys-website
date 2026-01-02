import React from 'react';
import { SKILLS } from '../constants';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

// Transform skill data for visualization
// For aesthetics, we assign an arbitrary proficiency score for the visual
const SKILL_DATA = [
  { subject: 'Stata', A: 90 },
  { subject: 'R Studio', A: 75 },
  { subject: 'M&E', A: 95 },
  { subject: 'Epidemiology', A: 90 },
  { subject: 'GIS', A: 80 },
  { subject: 'Writing', A: 85 },
];

const TOOLS_DATA = SKILLS.find(s => s.category === 'Tools')?.items.map(tool => ({
  name: tool,
  level: Math.floor(Math.random() * (100 - 70 + 1) + 70) // Mock data for visual variety
})) || [];

const SkillsViz: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-950 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-slate-900 to-transparent opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Text Content */}
            <div className="lg:w-1/3">
                <div className="mb-8">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Technical Proficiency</h2>
                    <div className="w-20 h-1 bg-primary-500 rounded-full mb-6"></div>
                    <p className="text-slate-400 leading-relaxed mb-6">
                        My expertise spans across advanced statistical analysis, rigorous research methodology, and the digital tools required to implement and monitor public health programs effectively.
                    </p>
                </div>

                <div className="space-y-6">
                    {SKILLS.map((skillGroup, idx) => (
                        <div key={idx} className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
                            <h3 className="text-lg font-bold text-white mb-3">{skillGroup.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skillGroup.items.map((skill, sIdx) => (
                                    <span key={sIdx} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700 hover:border-primary-500/50 hover:text-primary-300 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Visuals */}
            <div className="lg:w-2/3 flex flex-col md:flex-row gap-8">
                
                {/* Radar Chart */}
                <div className="flex-1 bg-slate-900/50 rounded-2xl border border-slate-800 p-4 min-h-[300px] flex flex-col items-center justify-center">
                    <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-4">Core Competencies</h3>
                    <div className="w-full h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={SKILL_DATA}>
                                <PolarGrid stroke="#334155" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Proficiency"
                                    dataKey="A"
                                    stroke="#14b8a6"
                                    strokeWidth={3}
                                    fill="#14b8a6"
                                    fillOpacity={0.3}
                                />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                                    itemStyle={{ color: '#2dd4bf' }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Categories Cards Visual */}
                <div className="flex-1 grid grid-cols-1 gap-4">
                     {/* Just a visual representation of tools using simple bars or chips */}
                     <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-6">
                        <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-6">Tool Stack Impact</h3>
                        <div className="space-y-4">
                            {['Stata', 'R', 'REDCap', 'ArcGIS'].map((tool, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                                        <span>{tool}</span>
                                        <span>{(95 - i*10)}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full"
                                            style={{ width: `${95 - i*10}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                     </div>
                </div>

            </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsViz;