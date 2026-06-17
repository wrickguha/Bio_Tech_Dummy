import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface BasePair {
  char: string;
  mutant?: boolean;
  target?: boolean;
}

export const GenomeExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'browser' | 'crispr'>('browser');
  const [zoomedIn, setZoomedIn] = useState(false);
  const [crisprStep, setCrisprStep] = useState(0); // 0: Idle, 1: gRNA Bound, 2: Cleaved, 3: Repaired

  // HBB Gene segment around Sickle Cell mutation (beta-globin codon 6)
  // Mutant codon is GTG (Valine) instead of normal GAG (Glutamate)
  const dnaStrand: BasePair[] = [
    { char: 'A' }, { char: 'C' }, { char: 'T5', target: true }, { char: 'G', target: true }, { char: 'G', target: true },
    { char: 'A', target: true }, { char: 'C', target: true }, { char: 'T', target: true }, { char: 'C', target: true }, { char: 'C', target: true },
    { char: 'T', target: true }, { char: 'G', target: true }, 
    { char: 'T', mutant: true, target: true }, // The mutant base (A to T mutation in beta globin)
    { char: 'G', target: true }, { char: 'A', target: true }, { char: 'A', target: true }, { char: 'G', target: true }, { char: 'T', target: true },
    { char: 'C', target: true }, { char: 'T5' }, { char: 'G' }, { char: 'A' }, { char: 'A' }, { char: 'C' }
  ];

  const getComplement = (char: string): string => {
    switch (char[0]) {
      case 'A': return 'T';
      case 'T': return 'A';
      case 'C': return 'G';
      case 'G': return 'C';
      default: return 'N';
    }
  };

  const handleNextCrisprStep = () => {
    if (crisprStep < 3) {
      setCrisprStep(prev => prev + 1);
    }
  };

  const resetCrispr = () => {
    setCrisprStep(0);
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-6 min-h-[500px] flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />
      
      {/* Interactive Tabs */}
      <div className="flex border-b border-cyan-electric/15 mb-6 z-10">
        <button
          onClick={() => setActiveTab('browser')}
          className={`px-5 py-3 font-space font-medium text-sm transition-all relative ${
            activeTab === 'browser' ? 'text-teal-neon' : 'text-gray-400 hover:text-white'
          }`}
        >
          Chromosome Browser
          {activeTab === 'browser' && (
            <motion.div layoutId="explorerTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-neon" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('crispr')}
          className={`px-5 py-3 font-space font-medium text-sm transition-all relative ${
            activeTab === 'crispr' ? 'text-teal-neon' : 'text-gray-400 hover:text-white'
          }`}
        >
          CRISPR Cas9 Simulator
          {activeTab === 'crispr' && (
            <motion.div layoutId="explorerTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-neon" />
          )}
        </button>
      </div>

      {/* Tab 1: Chromosome Browser */}
      {activeTab === 'browser' && (
        <div className="flex-1 flex flex-col justify-between z-10">
          <div>
            <h4 className="text-xl font-bold font-space text-white mb-2">Human Chromosome 11 (11p15.4)</h4>
            <p className="text-sm text-gray-400 mb-6">
              Navigate down to nucleotide-level resolution. Click "Zoom to Gene" to inspect the HBB mutation site.
            </p>
          </div>

          {/* Chromosome 11 Slider Graphic */}
          <div className="relative my-8 p-4 bg-space-dark/40 border border-cyan-electric/10 rounded-2xl">
            <div className="text-xs text-cyan-electric font-mono mb-2 flex justify-between">
              <span>0 Mb</span>
              <span className="text-teal-neon">HBB Gene (5,204,272 bp)</span>
              <span>135 Mb</span>
            </div>
            
            {/* Styled Chromosome shape */}
            <div className="h-8 bg-gradient-to-r from-gray-700 via-teal-neon/40 to-gray-700 rounded-full flex items-center justify-between px-1 border border-white/10 relative overflow-hidden">
              <div className="w-4 h-full bg-space-deep/90 border-r border-l border-white/20 absolute left-[30%]" />
              <div className="w-[8%] h-[120%] bg-cyan-electric absolute left-[5.2%] filter blur-[1px] animate-pulse" />
            </div>

            <div className="mt-4 flex justify-center">
              <button
                onClick={() => setZoomedIn(!zoomedIn)}
                className="px-5 py-2 rounded-xl bg-cyan-electric/15 hover:bg-cyan-electric/25 border border-cyan-electric/30 text-cyan-electric text-xs font-mono transition-all"
              >
                {zoomedIn ? 'Zoom Out to Chromosome' : 'Zoom into HBB Gene Strand'}
              </button>
            </div>
          </div>

          {/* Dynamic DNA Zoom Screen */}
          <div className="min-h-[160px] flex items-center justify-center bg-space-deep/60 rounded-2xl border border-white/5 p-4 overflow-x-auto">
            {zoomedIn ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center space-y-4"
              >
                {/* 5' Strand */}
                <div className="flex gap-1.5 font-mono text-base font-bold">
                  <span className="text-cyan-electric text-xs mr-2 flex items-center">5'</span>
                  {dnaStrand.map((bp, idx) => (
                    <div 
                      key={`5-${idx}`} 
                      className={`w-7 h-9 flex items-center justify-center rounded border ${
                        bp.mutant 
                          ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse' 
                          : bp.target 
                            ? 'bg-cyan-electric/10 border-cyan-electric/30 text-white'
                            : 'bg-white/5 border-white/10 text-gray-500'
                      }`}
                    >
                      {bp.char}
                    </div>
                  ))}
                  <span className="text-cyan-electric text-xs ml-2 flex items-center">3'</span>
                </div>

                {/* Hydrogen Bonds */}
                <div className="flex gap-1.5 font-mono h-4">
                  <span className="w-4 mr-2" />
                  {dnaStrand.map((_, idx) => (
                    <div key={`bond-${idx}`} className="w-7 flex flex-col justify-center items-center opacity-30">
                      <div className="w-0.5 h-full bg-cyan-electric" />
                    </div>
                  ))}
                  <span className="w-4 ml-2" />
                </div>

                {/* 3' Strand */}
                <div className="flex gap-1.5 font-mono text-base font-bold">
                  <span className="text-cyan-electric text-xs mr-2 flex items-center">3'</span>
                  {dnaStrand.map((bp, idx) => (
                    <div 
                      key={`3-${idx}`} 
                      className={`w-7 h-9 flex items-center justify-center rounded border ${
                        bp.mutant 
                          ? 'bg-red-500/20 border-red-500 text-red-400' 
                          : bp.target 
                            ? 'bg-cyan-electric/10 border-cyan-electric/30 text-white'
                            : 'bg-white/5 border-white/10 text-gray-500'
                      }`}
                    >
                      {getComplement(bp.char)}
                    </div>
                  ))}
                  <span className="text-cyan-electric text-xs ml-2 flex items-center">5'</span>
                </div>

                <div className="text-xs font-mono text-center max-w-lg mt-2">
                  <span className="inline-block w-2.5 h-2.5 bg-red-500/30 border border-red-500 rounded mr-2" />
                  <span className="text-red-400 font-semibold">Sickle Cell Anemia SNP:</span> Glu6Val Mutation (A &gt; T sequence flip on codon 6).
                </div>
              </motion.div>
            ) : (
              <div className="text-gray-500 text-center text-sm font-mono p-4">
                [ Click 'Zoom into HBB Gene' to resolve base sequence ]
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: CRISPR Cas9 Simulator */}
      {activeTab === 'crispr' && (
        <div className="flex-1 flex flex-col justify-between z-10">
          <div>
            <h4 className="text-xl font-bold font-space text-white mb-2">CRISPR-Cas9 Gene Correction Platform</h4>
            <p className="text-sm text-gray-400">
              Guide the Cas9 endonuclease to scan, cleave, and repair the sickle cell anemia mutation on Chromosome 11.
            </p>
          </div>

          {/* Interactive Animation Screen */}
          <div className="relative my-6 min-h-[200px] bg-space-deep/80 rounded-2xl border border-cyan-electric/10 p-6 flex flex-col justify-center items-center overflow-hidden">
            
            {/* Cas9 Protein Overlay simulation */}
            {crisprStep >= 1 && crisprStep < 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-x-20 inset-y-6 bg-cyan-electric/5 border-2 border-dashed border-cyan-electric/40 rounded-full flex flex-col items-center justify-center pointer-events-none z-0"
              >
                <div className="text-[10px] font-mono text-cyan-electric tracking-widest uppercase bg-space-deep px-3 py-1 border border-cyan-electric/25 rounded-md -mt-24">
                  Cas9 Endonuclease Bound
                </div>
              </motion.div>
            )}

            {/* Gene sequences */}
            <div className="space-y-4 z-10 w-full flex flex-col items-center">
              
              {/* guide RNA alignment */}
              {crisprStep === 1 && (
                <motion.div 
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="flex gap-1.5 font-mono text-sm font-semibold text-teal-neon mb-2"
                >
                  <span className="text-xs text-teal-neon/70 flex items-center mr-2">gRNA:</span>
                  {dnaStrand.map((bp, idx) => (
                    <div 
                      key={`g-${idx}`} 
                      className={`w-6 h-6 flex items-center justify-center rounded border border-dashed border-teal-neon/40 ${
                        bp.target ? 'bg-teal-neon/10' : 'opacity-0'
                      }`}
                    >
                      {bp.target ? getComplement(bp.char) : ''}
                    </div>
                  ))}
                  <span className="w-10" />
                </motion.div>
              )}

              {/* Main DNA display */}
              <div className="flex gap-1.5 font-mono text-base font-bold">
                {dnaStrand.map((bp, idx) => {
                  const isCleaveSite = bp.mutant && crisprStep === 2;
                  const isRepaired = bp.mutant && crisprStep === 3;

                  return (
                    <motion.div
                      key={`sim-${idx}`}
                      animate={
                        isCleaveSite 
                          ? { y: [0, -10, 20], opacity: 0 } 
                          : isRepaired 
                            ? { scale: [1, 1.2, 1], backgroundColor: 'rgba(0,255,198,0.25)', borderColor: '#00FFC6', color: '#00FFC6' }
                            : {}
                      }
                      transition={{ duration: 0.6 }}
                      className={`w-7 h-9 flex items-center justify-center rounded border ${
                        isRepaired
                          ? 'bg-teal-neon/20 border-teal-neon text-teal-neon font-extrabold'
                          : bp.mutant && crisprStep < 2
                            ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse'
                            : bp.target
                              ? 'bg-cyan-electric/5 border-cyan-electric/25 text-white'
                              : 'bg-white/5 border-white/10 text-gray-500'
                      }`}
                    >
                      {isRepaired ? 'A' : bp.char}
                    </motion.div>
                  );
                })}
              </div>

              {/* Sparkles / cutting indicator */}
              {crisprStep === 2 && (
                <div className="text-red-400 font-mono text-xs uppercase tracking-widest animate-bounce mt-2 z-20 bg-red-950/40 border border-red-500/30 px-3 py-1 rounded-md">
                  ⚡ Cleavage Active: Double Strand Break ⚡
                </div>
              )}

              {/* Complementary DNA strand */}
              {crisprStep !== 2 && (
                <div className="flex gap-1.5 font-mono text-base font-bold">
                  {dnaStrand.map((bp, idx) => {
                    const isRepaired = bp.mutant && crisprStep === 3;
                    return (
                      <div
                        key={`comp-sim-${idx}`}
                        className={`w-7 h-9 flex items-center justify-center rounded border ${
                          isRepaired
                            ? 'bg-teal-neon/20 border-teal-neon text-teal-neon font-extrabold'
                            : bp.mutant
                              ? 'bg-red-500/20 border-red-500 text-red-400'
                              : bp.target
                                ? 'bg-cyan-electric/5 border-cyan-electric/25 text-white'
                                : 'bg-white/5 border-white/10 text-gray-500'
                        }`}
                      >
                        {isRepaired ? 'T' : getComplement(bp.char)}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Simulation Status Messaging */}
            <div className="mt-8 text-center text-sm font-mono h-8">
              {crisprStep === 0 && <span className="text-gray-400">Step 1: Click "Design & Bind gRNA" to guide Cas9.</span>}
              {crisprStep === 1 && <span className="text-cyan-electric">Step 2: gRNA hybridized. Click "Trigger Cas9 Endonuclease" to cut DNA.</span>}
              {crisprStep === 2 && <span className="text-red-400">Step 3: DNA sliced. Click "Deliver Correction Template" to restore sequence.</span>}
              {crisprStep === 3 && (
                <span className="text-teal-neon font-bold flex items-center justify-center gap-2">
                  <svg className="w-5 h-5 text-teal-neon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  SUCCESS: Point Mutation Cleared. Wild-type HBB Gene restored.
                </span>
              )}
            </div>
          </div>

          {/* Interactive controls */}
          <div className="flex justify-center gap-3">
            {crisprStep === 0 && (
              <button
                onClick={handleNextCrisprStep}
                className="px-6 py-2.5 rounded-xl bg-cyan-electric hover:bg-cyan-electric/80 text-space-dark text-xs font-mono font-bold transition-all shadow-[0_0_15px_rgba(0,229,255,0.4)]"
              >
                Design & Bind gRNA
              </button>
            )}
            {crisprStep === 1 && (
              <button
                onClick={handleNextCrisprStep}
                className="px-6 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-mono font-bold transition-all shadow-[0_0_15px_rgba(239,68,68,0.4)]"
              >
                Trigger Cas9 Endonuclease
              </button>
            )}
            {crisprStep === 2 && (
              <button
                onClick={handleNextCrisprStep}
                className="px-6 py-2.5 rounded-xl bg-teal-neon hover:bg-teal-neon/80 text-space-dark text-xs font-mono font-bold transition-all shadow-[0_0_15px_rgba(0,255,198,0.4)]"
              >
                Deliver Correction Template
              </button>
            )}
            {crisprStep === 3 && (
              <button
                onClick={resetCrispr}
                className="px-6 py-2.5 rounded-xl bg-space-dark border border-cyan-electric/20 text-cyan-electric text-xs font-mono transition-all hover:bg-space-dark/80"
              >
                Reset CRISPR Simulation
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default GenomeExplorer;
