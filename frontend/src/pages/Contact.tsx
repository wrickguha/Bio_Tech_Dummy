import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Check, Send, Sparkles, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  const [partnerName, setPartnerName] = useState('');
  const [institute, setInstitute] = useState('');
  const [inquiryType, setInquiryType] = useState('Research Collaboration');
  const [proposal, setProposal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName || !institute || !proposal) return;
    setSubmitted(true);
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
      className="space-y-12 text-left py-4"
    >
      
      {/* Introduction */}
      <motion.section variants={itemVariants} className="academic-card rounded-2xl p-6 md:p-8 bg-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5E9] border border-[#C5E1A5] text-[#4D831F] text-xs font-mono tracking-widest uppercase">
          <Mail size={12} />
          Communications Hub
        </div>
        <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33]">
          Collaborate & Connect
        </h1>
        <p className="text-gray-600 text-sm leading-relaxed max-w-4xl font-sans">
          Request academic collaborations, discuss student and Ph.D. opportunities, or contact the research team for cardiovascular biomarker, diabetes, and translational medicine projects.
        </p>
      </motion.section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
        
        {/* Left Side: Partnership Form */}
        <motion.div 
          variants={itemVariants}
          className="academic-card rounded-2xl p-6 bg-white border border-[#E2E8F0] relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#5C9B27]/5 to-transparent rounded-full filter blur-2xl pointer-events-none" />
          
          <div>
            <h3 className="text-lg font-bold font-space text-[#061C33] mb-1 flex items-center gap-2">
              <Sparkles className="text-[#5C9B27]" size={18} />
              Inquiry / Collaboration Form
            </h3>
            <p className="text-xs text-gray-500 mb-6">Submit research partnership inquiries, funding discussions, or academic collaboration requests directly to the lab.</p>

            {submitted ? (
              <div className="text-center py-10 space-y-4 bg-[#F8FAF9] rounded-2xl border border-[#C5E1A5]/50 p-5">
                <div className="w-12 h-12 bg-[#E8F5E9] border border-[#C5E1A5] text-[#4D831F] rounded-full flex items-center justify-center mx-auto">
                  <Check size={24} />
                </div>
                <h5 className="font-space font-bold text-[#061C33] text-lg">Inquiry Logged</h5>
                <p className="text-xs text-gray-600 leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong className="text-gray-900">{partnerName}</strong> representing <strong className="text-[#5C9B27]">{institute}</strong>. Your <span className="font-semibold">{inquiryType}</span> request has been logged and queued for review.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setPartnerName('');
                    setInstitute('');
                    setProposal('');
                  }}
                  className="px-4 py-2 bg-white border border-[#E2E8F0] hover:border-[#5C9B27] rounded-xl text-xs font-mono text-gray-650 hover:text-[#5C9B27] transition-all"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono text-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-500 font-mono block">YOUR NAME / PI NAME *</label>
                    <input
                      type="text"
                      required
                      value={partnerName}
                      onChange={e => setPartnerName(e.target.value)}
                      placeholder="Enter full name..."
                      className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-xs text-gray-800 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-500 font-mono block">AFFILIATION / INSTITUTION *</label>
                    <input
                      type="text"
                      required
                      value={institute}
                      onChange={e => setInstitute(e.target.value)}
                      placeholder="University or Institute..."
                      className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-xs text-gray-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 font-mono block">INQUIRY CATEGORY *</label>
                  <select
                    value={inquiryType}
                    onChange={e => setInquiryType(e.target.value)}
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-xs text-gray-850 focus:outline-none"
                  >
                    <option value="Research Collaboration">Research Collaboration</option>
                    <option value="Undergraduate course BOT-302 query">BOT-302 Query</option>
                    <option value="Postgraduate course BOT-504 query">BOT-504 Query</option>
                    <option value="Ph.D. Position Opening">Ph.D. Position Inquiry</option>
                    <option value="LAMP Diagnostics Assay consultation">LAMP Diagnostics Consultation</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 font-mono block">MESSAGE / PROPOSAL SUMMARY *</label>
                  <textarea
                    required
                    value={proposal}
                    onChange={e => setProposal(e.target.value)}
                    rows={4}
                    placeholder="Provide details about sample isolation, diagnostic projects, or advising questions..."
                    className="w-full bg-[#F8FAF9] border border-[#E2E8F0] focus:border-[#5C9B27] rounded-xl py-2 px-3 text-xs text-gray-800 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#5C9B27] hover:bg-[#4D831F] text-white font-space text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-[0_0_10px_rgba(92,155,39,0.2)]"
                >
                  Submit Inquiry <Send size={12} />
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Right Side: Office Contact & Schedule */}
        <motion.div variants={itemVariants} className="space-y-6">
          
          {/* Scheduling card */}
          <div className="academic-card rounded-2xl p-5 bg-[#FAFBFB] border border-gray-200/60 flex items-center gap-4 hover:border-[#5C9B27]/40 transition-all cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-[#E8F5E9] border border-[#C5E1A5] text-[#5C9B27] flex items-center justify-center shrink-0">
              <Calendar size={20} />
            </div>
            <div>
              <h4 className="font-space font-bold text-[#061C33] text-base">Book Consultations</h4>
              <p className="text-xs text-gray-500 mt-0.5">Schedule a slot during designated student hours (Mon & Wed 2-4 PM).</p>
            </div>
          </div>

          {/* Facility Location Card */}
          <div className="academic-card rounded-2xl p-6 bg-white border border-[#E2E8F0] space-y-5">
            <h4 className="font-space font-bold text-lg text-[#061C33] border-b border-[#E2E8F0] pb-2 flex items-center gap-2">
              <Building2 className="text-[#5C9B27]" size={18} />
              Office & Laboratory Headquarters
            </h4>
            
            <div className="space-y-4 text-xs font-mono text-gray-600">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#5C9B27] shrink-0" />
                <div>
                  <div className="font-bold text-[#061C33] font-space text-sm">TRANSLATIONAL CARDIOVASCULAR BIOLOGY LAB</div>
                  <div>Gujarat Biotechnology University</div>
                  <div>Gandhinagar, Gujarat, India</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={16} className="text-[#5C9B27] shrink-0" />
                <div>+91-33-2582-8750 (Extension: 412)</div>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#5C9B27] shrink-0" />
                <div>surya.ramachandran@gbu.edu.in</div>
              </div>
            </div>

            {/* Access notes */}
            <div className="border border-gray-150 rounded-xl p-4 bg-[#F8FAF9] text-xs text-gray-500 leading-relaxed relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#5C9B27]/10 to-transparent rounded-full filter blur-xl" />
              <strong className="text-[#061C33] font-space block mb-1">Visitor Notice:</strong>
              The laboratory is based at Gujarat Biotechnology University, Gandhinagar. Official visitors may coordinate access through the university administration and the faculty office before lab visits.
            </div>
          </div>

        </motion.div>

      </div>

    </motion.div>
  );
};
export default Contact;
