import React from 'react';
import { useApp } from '../store/store';
import { Sprout, Activity, Cpu, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export const Research: React.FC = () => {
  const { researchAreas } = useApp();

  const getIcon = (id: string) => {
    switch (id) {
      case 'res-1': return <Sprout className="text-[#5C9B27]" size={22} />;
      case 'res-2': return <Activity className="text-blue-600" size={22} />;
      case 'res-3': return <Cpu className="text-amber-600" size={22} />;
      case 'res-4': return <FileText className="text-purple-600" size={22} />;
      default: return <Sprout className="text-[#5C9B27]" size={22} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-12 text-left"
    >
      
      {/* Intro section */}
      <motion.section variants={cardVariants} className="academic-card rounded-2xl p-6 md:p-8 bg-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5E9] border border-[#C5E1A5] text-[#4D831F] text-xs font-mono tracking-widest uppercase">
          🧬 Research Portfolio
        </div>
        <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33]">
          Translational Cardiovascular Biology and Precision Health
        </h1>
        <p className="text-gray-600 text-sm leading-relaxed max-w-4xl font-sans">
          The research program integrates molecular biology, clinical cardiology, and public health to understand disease mechanisms in diabetes, vascular inflammation, maternal cardiometabolic risk, and inherited cardiac disorders. The lab uses high-throughput omics and functional studies to translate findings into biomarkers and intervention strategies.
        </p>
      </motion.section>

      {/* Grid of Research Areas */}
      <motion.section variants={cardVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {researchAreas.map(area => (
          <motion.div 
            key={area.id} 
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="academic-card rounded-2xl overflow-hidden bg-white flex flex-col justify-between border border-[#E2E8F0] group cursor-pointer"
          >
            
            {/* Image display */}
            <div className="h-60 relative overflow-hidden bg-gray-100">
              <motion.img 
                src={area.imageUrl} 
                alt={area.title} 
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover filter brightness-95" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-4 left-4 text-left flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md">
                  {getIcon(area.id)}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#A3E635] tracking-widest uppercase block font-bold">Research Area</span>
                  <h4 className="text-white font-space font-bold text-lg leading-tight -mt-0.5">{area.title}</h4>
                </div>
              </div>
            </div>

            {/* Description Info */}
            <div className="p-6 space-y-3">
              <div className="text-xs text-[#5C9B27] font-mono font-bold uppercase tracking-wider">
                {area.tagline}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed font-sans">
                {area.desc}
              </p>
            </div>

          </motion.div>
        ))}
      </motion.section>

      {/* Research focus banner */}
      <motion.section 
        variants={cardVariants}
        className="border border-emerald-200 bg-emerald-50/50 rounded-2xl p-5 text-left flex gap-4 items-start"
      >
        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          ✨
        </div>
        <div className="text-xs text-gray-600 space-y-1">
          <strong className="text-emerald-800 font-space block">Translational focus:</strong>
          Research is directed toward clinically meaningful endpoints, including early diagnosis of cardiac risk, mechanistic insight into vascular inflammation, and precision-medicine biomarker strategies for children and adults across metabolic and cardiovascular disorders.
        </div>
      </motion.section>

    </motion.div>
  );
};
export default Research;
