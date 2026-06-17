import React from 'react';
import { useApp } from '../store/store';
import { GraduationCap, Briefcase, Users, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const { profileBio, scientists } = useApp();

  const education = [
    { degree: 'Ph.D. in Botany (Mycology & Plant Pathology)', institute: 'University of Calcutta', year: '2018' },
    { degree: 'M.Sc. in Botany (First Class)', institute: 'Bose Institute & University of Calcutta', year: '2013' },
    { degree: 'B.Sc. in Botany (Honours)', institute: 'Presidency College, Kolkata', year: '2011' }
  ];

  const positions = [
    { role: 'Assistant Professor', dept: 'Department of Botany', period: '2020 - Present' },
    { role: 'Postdoctoral Fellow', dept: 'National Institute of Plant Genome Research (NIPGR)', period: '2018 - 2020' },
    { role: 'CSIR Junior/Senior Research Fellow', dept: 'Department of Botany, University of Calcutta', period: '2013 - 2018' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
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
      
      {/* Bio and Profile split card */}
      <motion.section variants={itemVariants} className="academic-card rounded-2xl p-6 md:p-8 bg-white space-y-6">
        <h2 className="text-2xl font-bold font-space text-[#061C33] border-b border-[#E2E8F0] pb-2">Biography</h2>
        <p className="text-gray-600 text-sm leading-relaxed max-w-5xl font-sans">
          {profileBio} My research centers on identifying fungal molecular markers, structural genomics of Colletotrichum species causing fruit decay, and developing visual colorimetric reagents for loop-mediated isothermal amplification (LAMP) detection of crop diseases directly on active farmlands.
        </p>
      </motion.section>

      {/* Grid: Education & Positions */}
      <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Education Card */}
        <div className="academic-card rounded-2xl p-6 bg-white space-y-4">
          <h3 className="text-lg font-bold font-space text-[#061C33] border-b border-[#E2E8F0] pb-2 flex items-center gap-2">
            <GraduationCap className="text-[#5C9B27]" size={18} />
            Academic Background
          </h3>

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ x: 3 }}
                className="flex gap-3 items-start transition-all"
              >
                <div className="w-1.5 h-1.5 bg-[#5C9B27] rounded-full shrink-0 mt-1.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-800">{edu.degree}</h4>
                  <p className="text-xs text-gray-500">{edu.institute} • {edu.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Positions Card */}
        <div className="academic-card rounded-2xl p-6 bg-white space-y-4">
          <h3 className="text-lg font-bold font-space text-[#061C33] border-b border-[#E2E8F0] pb-2 flex items-center gap-2">
            <Briefcase className="text-[#5C9B27]" size={18} />
            Professional Experience
          </h3>

          <div className="space-y-4">
            {positions.map((pos, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ x: 3 }}
                className="flex gap-3 items-start transition-all"
              >
                <div className="w-1.5 h-1.5 bg-[#5C9B27] rounded-full shrink-0 mt-1.5" />
                <div>
                  <h4 className="text-sm font-bold text-gray-800">{pos.role}</h4>
                  <p className="text-xs text-gray-500">{pos.dept} • {pos.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </motion.section>

      {/* Research Group Team Members */}
      <motion.section variants={itemVariants} className="academic-card rounded-2xl p-6 bg-white space-y-6">
        <h3 className="text-lg font-bold font-space text-[#061C33] border-b border-[#E2E8F0] pb-2 flex items-center gap-2">
          <Users className="text-[#5C9B27]" size={18} />
          Research Group & Scholars
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scientists.slice(1).map(sci => (
            <motion.div 
              key={sci.id} 
              whileHover={{ y: -3, borderColor: '#5C9B27' }}
              className="border border-[#E2E8F0] rounded-xl p-4 bg-[#FAFBFB] flex flex-col justify-between transition-all hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-gray-200">
                  <img src={sci.imageUrl} alt={sci.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-space font-bold text-base text-gray-800">{sci.name}</h4>
                  <span className="text-[10px] font-mono text-[#5C9B27] bg-[#E8F5E9] px-2 py-0.5 rounded border border-[#C5E1A5] uppercase">
                    {sci.role}
                  </span>
                  <p className="text-[11px] text-gray-500 font-mono mt-1">{sci.education}</p>
                </div>
                <p className="text-xs text-gray-600 font-sans leading-normal">{sci.bio}</p>
              </div>

              <div className="pt-3 border-t border-gray-100 mt-4 flex items-center gap-2">
                <MapPin size={12} className="text-gray-400" />
                <span className="text-[10px] text-gray-500 font-mono">Department of Botany, Room 204</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

    </motion.div>
  );
};
export default About;
