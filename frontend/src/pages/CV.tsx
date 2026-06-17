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
                <span>Room 204, Department of Botany</span>
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Mail size={12} className="text-[#5C9B27]" />
                <span>sandipan.guha@botany-univ.edu</span>
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <Phone size={12} className="text-[#5C9B27]" />
                <span>+91-33-2582-8750 (Ext: 412)</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Research Overview</h4>
            <p className="text-xs text-gray-600 leading-relaxed font-sans mt-1">
              {profileBio} Specializes in mycological systematics, qPCR profiling, appressorium cellular mechanics, and loop-mediated isothermal amplification (LAMP) diagnostic kit engineering for post-harvest agricultural protection.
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
                <span>Doctor of Philosophy (Ph.D.) in Botany</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2018</span>
              </div>
              <div className="text-gray-500">University of Calcutta, India</div>
              <div className="text-[11px] text-gray-600 mt-0.5 italic">Thesis title: "Studies on species complex dynamics and diagnostics of Colletotrichum species on tropical crops"</div>
            </div>
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Master of Science (M.Sc.) in Botany (First Class)</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2013</span>
              </div>
              <div className="text-gray-500">Bose Institute & University of Calcutta</div>
              <div className="text-[11px] text-gray-600 mt-0.5">Specialization: Mycology & Plant Pathology</div>
            </div>
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Bachelor of Science (B.Sc.) in Botany (Honours)</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2011</span>
              </div>
              <div className="text-gray-500">Presidency College, Kolkata</div>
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
                <span>Assistant Professor</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2020 – Present</span>
              </div>
              <div className="text-gray-500">Department of Botany, University of Calcutta</div>
              <ul className="list-inside list-disc text-[11px] text-gray-600 mt-1 space-y-0.5">
                <li>Lead investigator for the Molecular Diagnostics & Plant Pathology lab cluster.</li>
                <li>Taught undergraduate Mycology modules and postgraduate Molecular Diagnostics courses.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between items-baseline font-bold text-gray-800">
                <span>Postdoctoral Fellow</span>
                <span className="font-mono text-[11px] font-normal text-gray-500">2018 – 2020</span>
              </div>
              <div className="text-gray-500">National Institute of Plant Genome Research (NIPGR), New Delhi</div>
              <ul className="list-inside list-disc text-[11px] text-gray-600 mt-1 space-y-0.5">
                <li>Analyzed transcriptomics databases of fungal defense responses in legumes.</li>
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
              <strong className="text-gray-800 font-space block text-[11px] uppercase tracking-wider">Molecular Assays</strong>
              <div className="text-gray-600 text-[11px] leading-relaxed">
                Primer design, qPCR mastermix configuration, Loop-mediated isothermal amplification (LAMP) kinetics, sequencing library prep.
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-1 transition-all"
            >
              <strong className="text-gray-800 font-space block text-[11px] uppercase tracking-wider">Microbiology & Mycology</strong>
              <div className="text-gray-600 text-[11px] leading-relaxed">
                Fungal spore isolation, appressorium formation kinetics, confocal laser microscopy, pathotype screening, sterile cultures.
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ y: -2 }}
              className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-1 transition-all"
            >
              <strong className="text-gray-800 font-space block text-[11px] uppercase tracking-wider">Bioinformatics</strong>
              <div className="text-gray-600 text-[11px] leading-relaxed">
                Phylogenetic tree alignment, whole genome alignments, translation elongation factor (TEF-1a) mapping, ITS database matching.
              </div>
            </motion.div>
          </div>
        </section>

      </motion.article>

    </motion.div>
  );
};

export default CV;
