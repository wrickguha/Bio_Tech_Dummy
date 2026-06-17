import React, { useState } from 'react';
import { useApp } from '../store/store';
import { Search, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Publications: React.FC = () => {
  const { publications } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [expandedPubId, setExpandedPubId] = useState<string | null>(null);

  const topics = ['All', ...Array.from(new Set(publications.map(p => p.topic)))];

  const filteredPubs = publications.filter(pub => {
    const matchesSearch = 
      pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.doi.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTopic = selectedTopic === 'All' || pub.topic === selectedTopic;

    return matchesSearch && matchesTopic;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12 text-left"
    >
      
      {/* Intro */}
      <section className="academic-card rounded-2xl p-6 md:p-8 bg-white space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5E9] border border-[#C5E1A5] text-[#4D831F] text-xs font-mono tracking-widest uppercase">
          📚 Bibliography Database
        </div>
        <h1 className="text-3xl md:text-4.5xl font-extrabold font-space text-[#061C33]">
          Recent Publications & Research Papers
        </h1>
        <p className="text-gray-600 text-sm leading-relaxed max-w-4xl font-sans">
          Index of peer-reviewed journals, book chapters, and research bulletins compiled from botanical diagnostic studies. Feel free to search by keywords or filter by diagnostic category.
        </p>
      </section>

      {/* Filter and Search controls */}
      <section className="academic-card rounded-2xl p-5 bg-white flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search titles, authors, DOI..."
            className="w-full bg-[#F8FAF9] border border-[#E2E8F0] rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-[#5C9B27] font-sans"
          />
        </div>

        {/* Filter tags */}
        <div className="flex gap-1 overflow-x-auto w-full md:w-auto p-1 bg-gray-50 rounded-xl border border-gray-100 no-scrollbar">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono whitespace-nowrap transition-all ${
                selectedTopic === topic
                  ? 'bg-[#5C9B27] text-white font-bold'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

      </section>

      {/* Publications List */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {filteredPubs.length > 0 ? (
          filteredPubs.map(pub => {
            const isExpanded = expandedPubId === pub.id;
            return (
              <motion.div 
                key={pub.id}
                variants={itemVariants}
                layout="position"
                className={`academic-card rounded-2xl p-5 bg-white border border-[#E2E8F0] transition-all ${
                  isExpanded ? 'border-[#5C9B27] ring-1 ring-[#5C9B27]/25' : ''
                }`}
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  
                  <div className="space-y-2 flex-grow">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[9px] font-mono bg-[#E8F5E9] text-[#4D831F] border border-[#C5E1A5] px-2 py-0.5 rounded uppercase font-bold">
                        {pub.topic}
                      </span>
                      <span className="text-[10px] font-mono text-gray-500">{pub.journal} • {pub.year}</span>
                    </div>

                    <h4 
                      onClick={() => setExpandedPubId(isExpanded ? null : pub.id)}
                      className="text-lg font-bold font-space text-[#061C33] leading-snug cursor-pointer hover:text-[#5C9B27] transition-colors"
                    >
                      {pub.title}
                    </h4>

                    <p className="text-xs text-gray-500 font-medium">Authors: {pub.authors}</p>
                  </div>

                  {/* Right hand buttons */}
                  <div className="flex md:flex-col items-end gap-2 shrink-0">
                    <div className="text-xs text-[#4D831F] font-mono bg-[#E8F5E9] border border-[#C5E1A5] px-3 py-1 rounded-lg">
                      {pub.citations} Citations
                    </div>
                    <div className="text-[10px] text-gray-400 font-mono">
                      DOI: {pub.doi}
                    </div>
                  </div>

                </div>

                {/* Expanded abstract */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4 pt-4 border-t border-[#E2E8F0] text-xs text-gray-500 leading-relaxed space-y-3 font-sans overflow-hidden"
                    >
                      <div>
                        <strong className="text-gray-800 uppercase font-mono tracking-wider block mb-1">Abstract Summary:</strong>
                        <p>{pub.summary}</p>
                      </div>

                      <div className="flex gap-4 pt-1 items-center border-t border-gray-50 mt-2">
                        <a 
                          href={`https://doi.org/${pub.doi}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#5C9B27] font-mono font-bold hover:underline"
                        >
                          <ExternalLink size={12} />
                          CrossRef Registry
                        </a>
                        <span className="text-gray-200">|</span>
                        <span className="text-gray-400 font-mono">Database ID: {pub.id}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Toggle icon button */}
                <div 
                  onClick={() => setExpandedPubId(isExpanded ? null : pub.id)}
                  className="flex justify-center mt-2 pt-2 border-t border-gray-50 cursor-pointer text-gray-400 hover:text-[#5C9B27] transition-colors"
                >
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>

              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#E2E8F0] text-gray-400 font-mono text-sm">
            No papers match active search terms.
          </div>
        )}
      </motion.section>

    </motion.div>
  );
};
export default Publications;
