import React, { useState } from 'react';
import { useApp } from '../store/store';
import { Calendar, Clock, Download, FileText, HelpCircle, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Teaching: React.FC = () => {
  const { teachingCourses } = useApp();
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const mockSyllabusResources = [
    { name: 'BOT-302 Lab Manual - Fungal Identification', type: 'PDF', size: '4.2 MB' },
    { name: 'BOT-504 qPCR Primer Design Guidelines', type: 'PDF', size: '2.8 MB' },
    { name: 'BOT-101 Cryptogams Taxonomy Chart', type: 'Image', size: '12.4 MB' }
  ];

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
          🎓 Academic Courses & Lehre
        </div>
        <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33]">
          Teaching Portfolio & Courses
        </h1>
        <p className="text-gray-600 text-sm leading-relaxed max-w-4xl font-sans">
          Below are the teaching modules and academic mentoring activities led by Dr. Surya Ramachandran across biomedical science and medical biotechnology. The portfolio reflects a commitment to training future researchers in molecular medicine, disease mechanisms, and translational health research.
        </p>
      </motion.section>

      {/* Main Grid split: Courses vs Office Hours */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns: Courses List */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          <h3 className="font-space font-bold text-lg text-[#061C33] border-b border-[#E2E8F0] pb-2 uppercase tracking-wider">
            Active Curriculum Modules
          </h3>

          <div className="space-y-4">
            {teachingCourses.map(course => {
              const isExpanded = expandedCourseId === course.id;
              return (
                <motion.div 
                  key={course.id} 
                  layout="position"
                  className={`academic-card rounded-2xl p-6 bg-white border border-[#E2E8F0] transition-all hover:border-[#5C9B27]/40 ${
                    isExpanded ? 'border-[#5C9B27] ring-1 ring-[#5C9B27]/25' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono bg-[#E8F5E9] text-[#4D831F] border border-[#C5E1A5] px-2.5 py-0.5 rounded font-bold">
                          {course.code}
                        </span>
                        <span className="text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-0.5 rounded font-bold">
                          {course.level}
                        </span>
                        <span className="text-[10px] font-mono text-gray-500">{course.semester}</span>
                      </div>
                      <h4 
                        onClick={() => setExpandedCourseId(isExpanded ? null : course.id)}
                        className="text-lg font-bold font-space text-[#061C33] hover:text-[#5C9B27] cursor-pointer transition-colors mt-2"
                      >
                        {course.title}
                      </h4>
                    </div>

                    <button
                      onClick={() => setExpandedCourseId(isExpanded ? null : course.id)}
                      className="text-xs text-gray-500 hover:text-[#5C9B27] flex items-center gap-1 font-space shrink-0"
                    >
                      {isExpanded ? 'Collapse Details' : 'Expand Details'}
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>

                  <p className="text-gray-600 text-sm mt-3 leading-relaxed font-sans">
                    {course.description}
                  </p>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-5 pt-5 border-t border-gray-100 space-y-4 text-xs overflow-hidden"
                      >
                        <div>
                          <strong className="text-[#061C33] font-space block mb-2 uppercase tracking-wide text-[10px]">Key Syllabus Topics:</strong>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-inside list-disc text-gray-600 font-sans">
                            {course.code === 'BOT-302' && (
                              <>
                                <li>Fungal systematics and classification</li>
                                <li>Host-pathogen infection biology</li>
                                <li>Epidemiology of rust, smut, and anthracnose</li>
                                <li>Integrated chemical & organic biological control</li>
                              </>
                            )}
                            {course.code === 'BOT-504' && (
                              <>
                                <li>Nucleic acid extraction methodologies</li>
                                <li>qPCR design and multiplexing strategies</li>
                                <li>LAMP diagnostics chemistry & primer design</li>
                                <li>Bioinformatics pipelines & NCBI database alignment</li>
                              </>
                            )}
                            {course.code === 'BOT-101' && (
                              <>
                                <li>Algae and bryophyte morphology</li>
                                <li>Pteridophytes evolutionary transitions</li>
                                <li>Fungal life-cycle variations</li>
                                <li>Ecological significance of cryptogamic covers</li>
                              </>
                            )}
                          </ul>
                        </div>

                        <div className="pt-3 border-t border-gray-50 flex flex-wrap gap-4 items-center justify-between">
                          <span className="text-gray-400 font-mono text-[10px]">Assessment: 60% Exam / 40% Lab work</span>
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 bg-[#F8FAF9] hover:bg-[#EBF3EF] border border-[#E2E8F0] hover:border-[#5C9B27]/40 rounded-lg font-mono text-[10px] text-gray-700 transition-colors flex items-center gap-1">
                              <Download size={10} /> Course Syllabus
                            </button>
                            <button className="px-3 py-1.5 bg-[#5C9B27] hover:bg-[#4D831F] text-white rounded-lg font-mono text-[10px] font-bold transition-colors flex items-center gap-1">
                              <ExternalLink size={10} /> Join Teams Space
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Office Hours and Resources */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h3 className="font-space font-bold text-lg text-[#061C33] border-b border-[#E2E8F0] pb-2 uppercase tracking-wider">
            Consultation Details
          </h3>

          {/* Consultation Hours Card */}
          <div className="academic-card rounded-2xl p-5 bg-[#FAFBFB] border border-gray-200/60 space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#E8F5E9] text-[#5C9B27] flex items-center justify-center">
              <Calendar size={18} />
            </div>
            
            <div className="space-y-3">
              <h4 className="font-space font-bold text-base text-[#061C33]">Weekly Student Hours</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                Dr. Ramachandran is available for research mentoring, academic course queries, and thesis advising in cardiovascular and translational biotechnology.
              </p>

              <div className="space-y-2.5 pt-2 text-xs font-mono text-gray-700">
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#5C9B27]" />
                  <span>Mon & Wed: 02:00 PM – 04:00 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#5C9B27]" />
                  <span>Friday: By appointment only</span>
                </div>
                <div className="flex items-start gap-2 pt-1 border-t border-gray-100 mt-2">
                  <span className="text-[10px] text-[#5C9B27] bg-[#E8F5E9] border border-[#C5E1A5] px-2 py-0.5 rounded uppercase font-bold shrink-0 mt-0.5">
                    Location
                  </span>
                  <span className="font-sans text-gray-600 text-xs">
                    Gujarat Biotechnology University, Gandhinagar
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Syllabus Resources */}
          <div className="academic-card rounded-2xl p-5 bg-white space-y-4 border border-[#E2E8F0]">
            <h4 className="font-space font-bold text-base text-[#061C33]">Syllabus Materials</h4>
            
            <div className="space-y-3">
              {mockSyllabusResources.map((res, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ x: 3 }}
                  className="p-3 bg-[#F8FAF9] rounded-xl border border-gray-100 flex items-center justify-between hover:bg-[#EBF3EF] hover:border-[#5C9B27]/20 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText size={16} className="text-gray-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-gray-800 truncate">{res.name}</div>
                      <div className="text-[9px] text-gray-500 font-mono">{res.type} • {res.size}</div>
                    </div>
                  </div>
                  <button className="p-1.5 bg-white border border-gray-200 hover:border-[#5C9B27] rounded-lg text-gray-500 hover:text-[#5C9B27] transition-all">
                    <Download size={12} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Student Q&A Help */}
          <div className="academic-card rounded-2xl p-5 bg-blue-50/40 border border-blue-100 flex gap-3.5 text-left">
            <HelpCircle className="text-blue-500 shrink-0" size={20} />
            <div className="space-y-1">
              <h5 className="font-space font-bold text-blue-800 text-xs">Need Extension Permission?</h5>
              <p className="text-[11px] text-blue-700/80 leading-relaxed font-sans">
                If you are enrolling late or need research group clearance codes for molecular pathogen labs, please submit the request via the Contact form.
              </p>
            </div>
          </div>

        </motion.div>

      </div>

    </motion.div>
  );
};

export default Teaching;
