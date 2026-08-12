import React from 'react';
import { useApp } from '../store/store';
import { Printer, Download, Mail, Phone, MapPin, GraduationCap, Briefcase, FileText, Database, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export const CV: React.FC = () => {
  const { profileName, profileRole, profileDept, profileBio, publications, awards } = useApp();

  const handlePrint = () => {
    window.print();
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
      className="space-y-8 max-w-5xl mx-auto text-left py-4"
    >
      
      {/* Control panel: Print & Download options */}
      <motion.section variants={itemVariants} className="academic-card rounded-2xl p-4 bg-white flex justify-between items-center border border-[#E2E8F0] shadow-sm print:hidden">
        <span className="text-xs text-gray-500 font-mono flex items-center gap-1.5">
          <Shield size={14} className="text-[#5C9B27]" />
          Verified Academic Record (Last Sync: June 2026)
        </span>
        <div className="flex gap-2">
          <button 
            onClick={handlePrint}
            className="px-3.5 py-1.5 rounded-lg border border-gray-250 bg-white hover:bg-gray-50 text-xs font-mono font-bold text-gray-700 transition-colors flex items-center gap-1.5"
          >
            <Printer size={13} /> Print CV
          </button>
          <a 
            href="#download" 
            onClick={(e) => { e.preventDefault(); alert("Academic PDF CV file would download here."); }}
            className="px-3.5 py-1.5 rounded-lg bg-[#5C9B27] hover:bg-[#4D831F] text-xs font-mono font-bold text-white transition-colors flex items-center gap-1.5"
          >
            <Download size={13} /> Download PDF
          </a>
        </div>
      </motion.section>

      {/* Main CV Core Body */}
      <motion.article 
        variants={itemVariants} 
        className="bg-white border border-[#E2E8F0] shadow-md rounded-3xl p-8 md:p-12 space-y-10 print:border-0 print:shadow-none print:p-0"
      >
        
        {/* CV Header: Contact & Profile Title */}
        <header className="border-b-2 border-[#061C33] pb-6 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33]">
                {profileName}
              </h1>
              <h2 className="text-lg font-semibold text-[#5C9B27] font-space mt-1">{profileRole}</h2>
              <p className="text-xs text-gray-500 font-mono">{profileDept}</p>
            </div>
            
            <div className="space-y-1.5 text-xs font-mono text-gray-600 md:text-right shrink-0">
              <div className="flex items-center md:justify-end gap-2">
                <MapPin size={12} className="text-[#5C9B27]" />
                <span>Gujarat Biotechnology University, Gandhinagar</span>
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Mail size={12} className="text-[#5C9B27]" />
                <span>surya.ramachandran@gbu.edu.in</span>
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Phone size={12} className="text-[#5C9B27]" />
                <span>+91 79-69014-911 (PA to DG)</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Research Overview</h4>
            <p className="text-xs text-gray-600 leading-relaxed font-sans mt-1">
              {profileBio} Her research integrates biomarker discovery, translational cardiovascular biology, and precision health strategies for disease risk prediction and early intervention.
            </p>
          </div>
        </header>

        {/* Section 1: Education */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold font-mono text-[#061C33] border-b border-gray-200 pb-1.5 uppercase tracking-wider flex items-center gap-2">
            <GraduationCap size={16} className="text-[#5C9B27]" />
            Education & Academic Credentials
          </h3>
          <div className="space-y-4 text-xs font-sans">
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Bachelor’s Degree in Botany</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">1996</span>
              </div>
              <div className="text-gray-500">University of Kerala</div>
            </div>
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Master’s Degree in Microbiology</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">1998</span>
              </div>
              <div className="text-gray-500">Manonmaniam Sundaranar University</div>
            </div>
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Doctoral Degree in Tumor Biology</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2009</span>
              </div>
              <div className="text-gray-500">Mahatma Gandhi University / Regional Cancer Centre</div>
            </div>
          </div>
        </section>

        {/* Section 2: Appointments */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold font-mono text-[#061C33] border-b border-gray-200 pb-1.5 uppercase tracking-wider flex items-center gap-2">
            <Briefcase size={16} className="text-[#5C9B27]" />
            Academic Appointments
          </h3>
          <div className="space-y-4 text-xs font-sans">
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Associate Professor</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2022 – Present</span>
              </div>
              <div className="text-gray-500">Gujarat Biotechnology University</div>
              <ul className="list-inside list-disc text-[11px] text-gray-600 mt-1 space-y-0.5">
                <li>Leads translational cardiovascular and metabolic disease research.</li>
                <li>Mentors doctoral scholars in precision medicine and biomarker discovery.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Program Scientist</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2012 – 2022</span>
              </div>
              <div className="text-gray-500">Rajiv Gandhi Centre for Biotechnology</div>
              <ul className="list-inside list-disc text-[11px] text-gray-600 mt-1 space-y-0.5">
                <li>Focused on cardiovascular diseases, diabetes biology, and high-throughput biomarker research.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Funded Projects & Grants */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold font-mono text-[#061C33] border-b border-gray-200 pb-1.5 uppercase tracking-wider flex items-center gap-2">
            <Database size={16} className="text-[#5C9B27]" />
            Research Funding & Sponsored Projects
          </h3>
          <div className="space-y-3 text-xs font-sans">
            {awards.filter(a => a.id === 'aw-3').map(aw => (
              <div key={aw.id}>
                <div className="flex justify-between items-baseline font-bold text-gray-800">
                  <span>{aw.title} (Principal Investigator)</span>
                  <span className="font-mono text-[11px] font-normal text-gray-500">2024 – 2027</span>
                </div>
                <div className="text-gray-500">Sponsor: {aw.issuer}</div>
                <div className="text-[11px] text-gray-600 mt-0.5">{aw.details}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Selected Publications */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold font-mono text-[#061C33] border-b border-gray-200 pb-1.5 uppercase tracking-wider flex items-center gap-2">
            <FileText size={16} className="text-[#5C9B27]" />
            Selected Bibliography
          </h3>
          <div className="space-y-3.5 text-xs font-sans">
            {publications.map((pub, idx) => (
              <div key={pub.id} className="flex gap-2 items-start">
                <span className="font-mono text-[10px] text-gray-400 w-4 shrink-0 mt-0.5">[{idx+1}]</span>
                <div>
                  <div className="text-gray-800 font-semibold">
                    {pub.authors} ({pub.year}). {pub.title}. <span className="italic">{pub.journal}</span>.
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono mt-0.5">DOI: {pub.doi} | Citations: {pub.citations}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Tech Expertise */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold font-mono text-[#061C33] border-b border-gray-200 pb-1.5 uppercase tracking-wider flex items-center gap-2">
            🛡️ Key Technical Capabilities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-1 transition-all"
            >
              <strong className="text-gray-800 font-space block text-[11px] uppercase tracking-wider">Molecular Biology</strong>
              <div className="text-gray-600 text-[11px] leading-relaxed">
                Gene expression analysis, disease biomarker discovery, mechanistic signaling studies, and translational molecular diagnostics.
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-1 transition-all"
            >
              <strong className="text-gray-800 font-space block text-[11px] uppercase tracking-wider">Cardiometabolic Research</strong>
              <div className="text-gray-600 text-[11px] leading-relaxed">
                Atherosclerosis, diabetes-linked vascular injury, maternal hypercholesterolemia, and fetal programming in cardiovascular disease.
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-1 transition-all"
            >
              <strong className="text-gray-800 font-space block text-[11px] uppercase tracking-wider">Omics & Data Science</strong>
              <div className="text-gray-600 text-[11px] leading-relaxed">
                Methylome sequencing, single-cell RNA sequencing, spatial transcriptomics, and cardiac electrophysiology analysis for precision medicine.
              </div>
            </motion.div>
          </div>
        </section>

      </motion.article>

    </motion.div>
  );
};

export default CV;
