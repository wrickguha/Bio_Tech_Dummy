import React, { useState, useEffect } from 'react';
import { useApp } from '../../store/store';
import { translations } from '../../store/translations';
import { TrendingUp, Award, Activity, FileText, Globe, DollarSign } from 'lucide-react';

export const BloombergDashboard: React.FC = () => {
  const { language } = useApp();
  const t = translations[language];

  // Animated counters
  const [citations, setCitations] = useState(1150);
  const [funding, setFunding] = useState(38.2);

  useEffect(() => {
    const citationInterval = setInterval(() => {
      setCitations(prev => prev + Math.floor(Math.random() * 2));
    }, 4000);

    const fundingInterval = setInterval(() => {
      setFunding(prev => +(prev + (Math.random() * 0.02)).toFixed(2));
    }, 9000);

    return () => {
      clearInterval(citationInterval);
      clearInterval(fundingInterval);
    };
  }, []);

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Col 1: Core Telemetry Stats */}
      <div className="md:col-span-1 space-y-6">
        
        {/* Total Citations */}
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden bg-space-dark/30">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingUp size={80} className="text-cyan-electric" />
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">{t.stats_citations}</div>
          <div className="text-4xl font-extrabold font-space text-cyan-electric neon-text-cyan">
            {citations.toLocaleString()}
          </div>
          <div className="text-[10px] text-green-400 font-mono mt-2 flex items-center gap-1">
            <span>▲ +14.2% YoY growth rate</span>
          </div>
        </div>

        {/* Research Funding */}
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden bg-space-dark/30">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <DollarSign size={80} className="text-teal-neon" />
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">{t.stats_funding}</div>
          <div className="text-4xl font-extrabold font-space text-teal-neon neon-text-teal">
            ${funding}M
          </div>
          <div className="text-[10px] text-cyan-electric font-mono mt-2">
            NIH R01, Chan Zuckerberg & Wellcome Trust grants.
          </div>
        </div>

        {/* Clinical Impact */}
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden bg-space-dark/30">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity size={80} className="text-purple-400" />
          </div>
          <div className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-1">{t.stats_impact}</div>
          <div className="text-3xl font-extrabold font-space text-purple-400">
            2 IND Trials
          </div>
          <div className="text-[10px] text-gray-400 font-mono mt-2">
            Targeting HbS sickle cell & PCSK9 lipid pathways.
          </div>
        </div>

      </div>

      {/* Col 2: Publication Growth Trend (Custom SVG Chart) */}
      <div className="md:col-span-2 glass-panel rounded-2xl p-6 flex flex-col justify-between bg-space-dark/20">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-space font-bold text-lg text-white flex items-center gap-2">
              <FileText size={18} className="text-cyan-electric" />
              Annual Publication Growth & Impact Curves
            </h4>
            <span className="text-[10px] bg-cyan-electric/10 border border-cyan-electric/25 px-2 py-0.5 rounded text-cyan-electric font-mono">
              Live Index
            </span>
          </div>
          <p className="text-xs text-gray-400 mb-6">
            Indexed papers across Nature, Science, Cell, and leading biomedical journals since founding.
          </p>
        </div>

        {/* Styled SVG Chart */}
        <div className="w-full h-[180px] relative">
          <svg className="w-full h-full" viewBox="0 0 500 180" preserveAspectRatio="none">
            {/* Grid Lines */}
            <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <line x1="0" y1="80" x2="500" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <line x1="0" y1="130" x2="500" y2="130" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

            {/* Citations curve area */}
            <path
              d="M 10 160 Q 120 140 230 90 T 450 30 L 450 160 Z"
              fill="url(#chartGradCyan)"
              opacity="0.15"
            />
            {/* Citations curve line */}
            <path
              d="M 10 160 Q 120 140 230 90 T 450 30"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="2.5"
              className="neon-border-cyan"
            />

            {/* Publication bars */}
            <rect x="40" y="140" width="16" height="20" rx="3" fill="rgba(0, 255, 198, 0.4)" />
            <rect x="130" y="115" width="16" height="45" rx="3" fill="rgba(0, 255, 198, 0.5)" />
            <rect x="220" y="90" width="16" height="70" rx="3" fill="rgba(0, 255, 198, 0.6)" />
            <rect x="310" y="65" width="16" height="95" rx="3" fill="rgba(0, 255, 198, 0.7)" />
            <rect x="400" y="40" width="16" height="120" rx="3" fill="rgba(0, 255, 198, 0.9)" />

            {/* Gradients */}
            <defs>
              <linearGradient id="chartGradCyan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>

          {/* X Axis Labels */}
          <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-2">
            <span>2021 (Founding)</span>
            <span>2022</span>
            <span>2023</span>
            <span>2024</span>
            <span>2025 (Current)</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-start gap-5 text-[10px] font-mono mt-4 pt-3 border-t border-white/5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-teal-neon rounded-sm" />
            <span className="text-gray-400">Publications Count</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-0.5 bg-cyan-electric inline-block" />
            <span className="text-gray-400">Cumulative Citations Impact</span>
          </div>
        </div>

      </div>

      {/* Row 2: Secondary Dashboard Cards */}
      <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Patents / IP Assets */}
        <div className="glass-panel rounded-2xl p-5 bg-space-dark/20 flex flex-col justify-between min-h-[140px]">
          <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
            <span>INTELLECTUAL PROPERTY</span>
            <Award size={14} className="text-cyan-electric" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold font-space text-white">12 Patents</div>
            <div className="text-xs text-gray-400 mt-1">Granted or pending CRISPR nucleases, evolution matrices & delivery vectors.</div>
          </div>
          <div className="text-[10px] text-cyan-electric font-mono">
            Latest: CRISPR-Apex Enzyme System (US 11,482,921).
          </div>
        </div>

        {/* Global Collaborators */}
        <div className="glass-panel rounded-2xl p-5 bg-space-dark/20 flex flex-col justify-between min-h-[140px]">
          <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
            <span>COLLABORATIVE MATRIX</span>
            <Globe size={14} className="text-teal-neon" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold font-space text-white">45+ Lab Hubs</div>
            <div className="text-xs text-gray-400 mt-1">Active global partnership exchange pipelines spanning 12 countries.</div>
          </div>
          <div className="text-[10px] text-teal-neon font-mono">
            Shared datasets synced across EMBL & NCBI portals.
          </div>
        </div>

        {/* Funding Allocation (Custom SVG Donut Chart) */}
        <div className="glass-panel rounded-2xl p-5 bg-space-dark/20 flex flex-col justify-between min-h-[140px]">
          <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
            <span>FUNDING ALLOCATION</span>
            <DollarSign size={14} className="text-purple-400" />
          </div>
          <div className="flex items-center gap-4 my-2">
            {/* Mini SVG Donut */}
            <svg className="w-16 h-16" viewBox="0 0 36 36">
              <path
                className="text-gray-800"
                strokeWidth="4"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-cyan-electric"
                strokeDasharray="45, 100"
                strokeWidth="4.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-teal-neon"
                strokeDasharray="30, 100"
                strokeDashoffset="-45"
                strokeWidth="4.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-purple-400"
                strokeDasharray="25, 100"
                strokeDashoffset="-75"
                strokeWidth="4.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>

            {/* Donut Legend */}
            <div className="text-[10px] space-y-1.5 font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-electric" />
                <span className="text-gray-400">45% CRISPR Research</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-neon" />
                <span className="text-gray-400">30% RNA Bio / mRNA</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-gray-400">25% LNP Delivery Systems</span>
              </div>
            </div>
          </div>
          <div className="text-[10px] text-purple-400 font-mono">
            92% of funds channeled directly to clinical assays.
          </div>
        </div>

      </div>

    </div>
  );
};
export default BloombergDashboard;
