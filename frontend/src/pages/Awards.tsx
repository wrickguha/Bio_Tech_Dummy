import React from 'react';
import { useApp } from '../store/store';
import { Award, Trophy, Bookmark, DollarSign, Milestone, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Awards: React.FC = () => {
  const { awards, milestones } = useApp();

  // Helper to resolve icon based on award title/type
  const getAwardIcon = (id: string) => {
    switch (id) {
      case 'aw-1': return <Trophy className="text-amber-500" size={20} />;
      case 'aw-2': return <Award className="text-[#5C9B27]" size={20} />;
      case 'aw-3': return <DollarSign className="text-blue-500" size={20} />;
      default: return <Bookmark className="text-gray-500" size={20} />;
    }
  };

  // Helper to format tags
  const getAwardTag = (id: string) => {
    switch (id) {
      case 'aw-1': return { text: 'Scientific Honor', style: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'aw-2': return { text: 'National Fellowship', style: 'bg-[#E8F5E9] text-[#4D831F] border-[#C5E1A5]' };
      case 'aw-3': return { text: 'Research Grant', style: 'bg-blue-50 text-blue-700 border-blue-200' };
      default: return { text: 'Award', style: 'bg-gray-50 text-gray-600 border-gray-200' };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-12 text-left"
    >
      
      {/* Intro section */}
      <motion.section variants={itemVariants} className="academic-card rounded-2xl p-6 md:p-8 bg-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5E9] border border-[#C5E1A5] text-[#4D831F] text-xs font-mono tracking-widest uppercase">
          🏆 Accolades & Funding
        </div>
        <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33]">
          Awards, Grants & Milestones
        </h1>
        <p className="text-gray-600 text-sm leading-relaxed max-w-4xl font-sans">
          Overview of research awards, fellowships, and honorary roles earned by Dr. Surya Ramachandran in cardiovascular science and translational biomedical research. These recognitions reflect sustained contributions to disease biology, faculty leadership, and national health innovation.
        </p>
      </motion.section>

      {/* Main Grid: Awards List & Lab Milestones Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side: Awards & Grants */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="font-space font-bold text-lg text-[#061C33] border-b border-[#E2E8F0] pb-2 uppercase tracking-wider">
            Honors & Funded Grants
          </h3>

          <div className="space-y-4">
            {awards.map(aw => {
              const tag = getAwardTag(aw.id);
              return (
                <motion.div 
                  key={aw.id} 
                  whileHover={{ y: -3, borderColor: '#5C9B27' }}
                  className="academic-card rounded-2xl p-6 bg-white border border-[#E2E8F0] flex gap-4 transition-all hover:shadow-sm cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-150 flex items-center justify-center shrink-0">
                    {getAwardIcon(aw.id)}
                  </div>
                  <div className="space-y-1.5 flex-grow">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className={`text-[9px] font-mono border px-2 py-0.5 rounded font-bold uppercase ${tag.style}`}>
                        {tag.text}
                      </span>
                      <span className="text-xs font-mono text-gray-400">{aw.year}</span>
                    </div>
                    <h4 className="font-space font-bold text-base text-[#061C33] leading-snug">
                      {aw.title}
                    </h4>
                    <p className="text-xs text-gray-500 font-medium">{aw.issuer}</p>
                    <p className="text-xs text-gray-600 font-sans leading-relaxed pt-1.5">
                      {aw.details}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Side: Timeline of Lab Milestones */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="font-space font-bold text-lg text-[#061C33] border-b border-[#E2E8F0] pb-2 uppercase tracking-wider flex items-center gap-1.5">
            <Milestone size={18} className="text-[#5C9B27]" />
            Lab Development Timeline
          </h3>

          <div className="relative border-l border-gray-200 ml-4 pl-6 space-y-8 py-2">
            {milestones.map(m => (
              <motion.div 
                key={m.id} 
                whileHover={{ x: 2 }}
                className="relative group transition-all"
              >
                {/* Timeline node */}
                <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-[#F8FAF9] bg-[#5C9B27] group-hover:scale-110 transition-transform shadow-sm" />
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono text-[#5C9B27] bg-[#E8F5E9] px-2 py-0.5 rounded">
                      {m.year}
                    </span>
                    <h5 className="font-space font-bold text-sm text-[#061C33]">{m.title}</h5>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans pr-2">
                    {m.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Core Support Standard Card */}
          <div className="academic-card rounded-2xl p-5 bg-blue-50/40 border border-blue-100/70 text-xs text-gray-600 flex items-start gap-3 mt-4">
            <ShieldCheck size={18} className="text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="text-blue-800 font-space block">Grant Compliance & Reporting:</strong>
              All funding received is subjected to rigorous audit controls mandated by SERB and University of Calcutta treasury departments. Annual progress portfolios are filed dynamically under project reference codes.
            </div>
          </div>

        </motion.div>

      </div>

    </motion.div>
  );
};

export default Awards;
