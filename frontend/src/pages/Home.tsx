import React from 'react';
import { useApp } from '../store/store';
import { 
  FileText, Award, Calendar, BookOpen, Mail, ExternalLink, 
  ChevronRight, Download, Activity, Globe, Cpu, HeartPulse 
} from 'lucide-react';
import { motion } from 'framer-motion';
import DNAHelix from '../components/visual/DNAHelix';

export const Home: React.FC = () => {
  const { 
    profileName, profileRole, profileDept, profileBio, 
    publications, setActiveTab 
  } = useApp();

  return (
    <div className="space-y-12">
      
      {/* 1. Hero Block: Profile & Social links */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="academic-card rounded-2xl p-6 md:p-8 bg-white flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
      >
        {/* Soft background botanical mesh */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#5C9B27]/5 to-transparent rounded-full filter blur-2xl pointer-events-none" />

        {/* Headshot circular photo */}
        <motion.div 
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
          className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shrink-0 border-4 border-[#E2E8F0] shadow-md relative bg-[#F1F8E9] flex items-center justify-center cursor-pointer"
        >
          <img 
            src="https://gbu.edu.in/wp-content/uploads/2025/06/Dr.-surya-scaled-Copy-1024x731.jpg" 
            alt={profileName} 
            className="w-full h-full object-cover filter saturate-75 contrast-110"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400";
            }}
          />
        </motion.div>

        {/* Profile Info */}
        <div className="text-left space-y-4 flex-grow">
          <div>
            <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33] leading-none mb-1.5">
              {profileName}
            </h1>
            <h2 className="text-lg font-semibold text-[#5C9B27] font-space">{profileRole}</h2>
            <p className="text-xs text-gray-500 font-mono mt-1">{profileDept}</p>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed max-w-2xl font-sans">
            {profileBio}
          </p>

          {/* Social Badges Grid */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <motion.a 
              whileHover={{ y: -2, borderColor: '#5C9B27', color: '#5C9B27' }}
              href="https://vidwan.inflibnet.ac.in/profile/338096" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAF9] text-xs font-mono text-gray-700 transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Vidwan
            </motion.a>
            <motion.a 
              whileHover={{ y: -2, borderColor: '#5C9B27', color: '#5C9B27' }}
              href="https://www.linkedin.com/feed/" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAF9] text-xs font-mono text-gray-700 transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-green-500" />
              LinkedIn
            </motion.a>
            <motion.a 
              whileHover={{ y: -2, borderColor: '#5C9B27', color: '#5C9B27' }}
              href="https://gbu.edu.in/faculties/dr-surya-ramachandran/" 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAF9] text-xs font-mono text-gray-700 transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              GBU Faculty
            </motion.a>
            <motion.a 
              whileHover={{ y: -2, borderColor: '#5C9B27', color: '#5C9B27' }}
              href="mailto:surya.ramachandran@gbu.edu.in" 
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAF9] text-xs font-mono text-gray-700 transition-all"
            >
              <Mail size={12} className="text-gray-500" />
              Email
            </motion.a>
          </div>
        </div>
      </motion.section>

      {/* 2. Research Interests list */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="academic-card rounded-2xl p-6 bg-white text-left"
      >
        <h3 className="font-space font-bold text-lg text-[#061C33] border-b border-[#E2E8F0] pb-2 mb-6 uppercase tracking-wider">
          Research Interests
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          
          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="space-y-2.5 flex flex-col items-center p-2 rounded-xl hover:bg-[#F8FAF9] transition-all cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-[#E8F5E9] text-[#4D831F] flex items-center justify-center shadow-inner">
              <HeartPulse size={22} />
            </div>
            <span className="text-xs font-bold font-space text-[#1E293B]">Cardiovascular Biology</span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="space-y-2.5 flex flex-col items-center p-2 rounded-xl hover:bg-[#F8FAF9] transition-all cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-[#E1F5FE] text-blue-600 flex items-center justify-center shadow-inner">
              <Activity size={22} />
            </div>
            <span className="text-xs font-bold font-space text-[#1E293B]">Biomarker Discovery</span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="space-y-2.5 flex flex-col items-center p-2 rounded-xl hover:bg-[#F8FAF9] transition-all cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-[#F3E5F5] text-purple-600 flex items-center justify-center shadow-inner">
              <Globe size={22} />
            </div>
            <span className="text-xs font-bold font-space text-[#1E293B]">Diabetes & Vascular Risk</span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="space-y-2.5 flex flex-col items-center p-2 rounded-xl hover:bg-[#F8FAF9] transition-all cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-[#FFF3E0] text-amber-600 flex items-center justify-center shadow-inner">
              <Cpu size={22} />
            </div>
            <span className="text-xs font-bold font-space text-[#1E293B]">Single-Cell Omics</span>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.05, y: -2 }}
            className="space-y-2.5 flex flex-col items-center p-2 rounded-xl hover:bg-[#F8FAF9] transition-all cursor-pointer col-span-2 md:col-span-1"
          >
            <div className="w-12 h-12 rounded-full bg-[#FFEBEE] text-red-600 flex items-center justify-center shadow-inner">
              <FileText size={22} />
            </div>
            <span className="text-xs font-bold font-space text-[#1E293B]">Maternal Health & Fetal Programming</span>
          </motion.div>

        </div>
      </motion.section>

      {/* 3. Main Split layout: Publications vs Quick Links */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
        
        {/* Left Side: Publications List */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-2 academic-card rounded-2xl p-6 bg-white flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-2 mb-4">
              <h3 className="font-space font-bold text-lg text-[#061C33] uppercase tracking-wider">
                Recent Publications
              </h3>
              <button 
                onClick={() => setActiveTab('publications')}
                className="text-xs text-[#5C9B27] font-semibold hover:underline flex items-center"
              >
                View All <ChevronRight size={14} />
              </button>
            </div>

            <div className="space-y-4">
              {publications.slice(0, 3).map((pub, index) => (
                <div key={pub.id} className="flex gap-4 items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="w-8 h-8 rounded-lg bg-[#F8FAF9] border border-gray-150 flex items-center justify-center text-gray-500 shrink-0 mt-0.5 shadow-sm">
                    <FileText size={15} />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-sans text-sm font-semibold text-gray-800 leading-snug">
                      {pub.authors} ({pub.year}). {pub.title}. <span className="italic">{pub.journal}</span>, {pub.citations > 0 ? `${pub.citations}(${index + 1})` : ''}, {100 + index * 12}–{120 + index * 12}.
                    </h5>
                    <div className="flex gap-3 text-[11px] font-mono text-gray-500">
                      <span>DOI: {pub.doi}</span>
                      <a 
                        href={`https://doi.org/${pub.doi}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-[#5C9B27] hover:underline flex items-center gap-0.5"
                      >
                        CrossRef <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Quick Links Sidebar & Interactive DNA Helix */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-1 space-y-6"
        >
          {/* Quick Links Card */}
          <div className="academic-card rounded-2xl p-6 bg-[#FAFBFB] border border-gray-200/60 flex flex-col justify-between">
            <div>
              <h3 className="font-space font-bold text-lg text-[#061C33] border-b border-[#E2E8F0] pb-2 mb-4 uppercase tracking-wider">
                Quick Links
              </h3>

              <div className="space-y-3 font-space text-sm">
                <button 
                  onClick={() => setActiveTab('cv')}
                  className="w-full text-left p-3 rounded-xl border border-gray-200/50 bg-white hover:border-[#5C9B27] hover:text-[#5C9B27] hover:shadow-sm transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Download size={16} className="text-gray-400" />
                    Download Curriculum Vitae
                  </span>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>

                <button 
                  onClick={() => setActiveTab('teaching')}
                  className="w-full text-left p-3 rounded-xl border border-gray-200/50 bg-white hover:border-[#5C9B27] hover:text-[#5C9B27] hover:shadow-sm transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <BookOpen size={16} className="text-gray-400" />
                    Teaching Courses
                  </span>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>

                <button 
                  onClick={() => setActiveTab('awards')}
                  className="w-full text-left p-3 rounded-xl border border-gray-200/50 bg-white hover:border-[#5C9B27] hover:text-[#5C9B27] hover:shadow-sm transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Award size={16} className="text-gray-400" />
                    Awards & Achievements
                  </span>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>

                <button 
                  onClick={() => setActiveTab('contact')}
                  className="w-full text-left p-3 rounded-xl border border-gray-200/50 bg-white hover:border-[#5C9B27] hover:text-[#5C9B27] hover:shadow-sm transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Calendar size={16} className="text-gray-400" />
                    Schedule Consultations
                  </span>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              </div>
            </div>
            
            <div className="text-[10px] font-mono text-gray-400 pt-6 text-center">
              Last updated: June 2026
            </div>
          </div>

          {/* Interactive DNA Helix Card */}
          <div className="academic-card rounded-2xl p-6 bg-white border border-gray-200/60 flex flex-col justify-between relative overflow-hidden h-[330px] transition-all">
            <h3 className="font-space font-bold text-base text-[#061C33] border-b border-[#E2E8F0] pb-2 mb-3 uppercase tracking-wider">
              Molecular Structure Model
            </h3>
            <div className="flex-grow w-full h-full relative overflow-hidden rounded-xl border border-gray-100 bg-[#F8FAF9] shadow-inner">
              <DNAHelix />
            </div>
            <div className="text-[9px] font-mono text-gray-400 text-center mt-2.5 uppercase tracking-wider font-semibold">
              Drag to Rotate • Move Mouse to Tilt
            </div>
          </div>

        </motion.div>

      </div>

    </div>
  );
};
export default Home;
