import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LabRoom {
  id: string;
  name: string;
  description: string;
  image: string;
  equipment: {
    name: string;
    specs: string;
    status: string;
    details: string;
    simulationLogs: string[];
  }[];
}

const labRooms: LabRoom[] = [
  {
    id: 'ngs-bay',
    name: 'Next-Gen Sequencing Bay',
    description: 'High-throughput sequencing suites mapping cellular transcripts and chromatin architectures.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=600',
    equipment: [
      {
        name: 'NovaSeq 8000 Transcriptor',
        specs: 'Output: Up to 8.5 Tb/run • Base Quality: >85% Q30',
        status: 'Sequencing HBB-04 cDNA library...',
        details: 'Performs spatial transcriptomics profiling on brain organoid slices to map RNA secondary structures in situ.',
        simulationLogs: [
          'Initializing flow cell configuration...',
          'Calibrating laser focus and temperature arrays [OK]',
          'Cluster amplification check: 98.4% efficiency [OK]',
          'Cycling chemistry (Read 1/2 in progress)...',
          'Exporting FASTQ base quality charts...',
          'SUCCESS: 98.2% Q30 score. 4.2 Billion reads generated.'
        ]
      }
    ]
  },
  {
    id: 'crispr-core',
    name: 'CRISPR Incubator Core',
    description: 'Cell line breeding and editing verification chambers under class-100 cleanroom standards.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=600',
    equipment: [
      {
        name: 'Enzyme Evolution Incubator',
        specs: 'Temp Control: ±0.05°C • CO2 Stability: 5.0%',
        status: 'Culturing mutant HBB stem cells...',
        details: 'Grows human hematopoietic stem cells (HSPCs) following CRISPR-Cas12a transfection to analyze base editing repair efficiencies.',
        simulationLogs: [
          'Pre-run environment check: CO2 = 5.0%, Temp = 37.0°C [OK]',
          'Injecting cell suspension cassettes into incubator slot 4B...',
          'Activating real-time microscopy fluorescence camera...',
          'Measuring transfection footprint (GFP expression: 84%)...',
          'Lysis and gDNA extraction complete...',
          'SUCCESS: Cell viability at 92.5%. Target mutation corrected.'
        ]
      }
    ]
  },
  {
    id: 'cryo-em',
    name: 'Cryo-EM Microscopy Suite',
    description: 'Atomic-scale visualization of CRISPR complexes bound to DNA targets.',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600',
    equipment: [
      {
        name: 'Krios Titan Electron Microscope',
        specs: 'Resolution: 1.2 Ångströms • Acceleration Voltage: 300 kV',
        status: 'Imaging Cas12a-gRNA-DNA complex...',
        details: 'Allows high-resolution structural mapping of engineered Cas nucleases to determine atomic contacts with target DNA loops.',
        simulationLogs: [
          'Charging electron source (FEG)...',
          'Vitrifying grid specimen in liquid ethane...',
          'Achieved cryogenic vacuum pressure: 1.2e-7 Pa [OK]',
          'Autofocusing lens arrays (130,000x magnification)...',
          'Capturing 4,000 micrograph frames...',
          'SUCCESS: 3D reconstruction complete. Resolution verified at 1.45 Å.'
        ]
      }
    ]
  },
  {
    id: 'lnp-lab',
    name: 'Lipid Nanoparticle Assembly Room',
    description: 'Formulating clinical-grade mRNA delivery systems targeting tissue targets.',
    image: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=600',
    equipment: [
      {
        name: 'NanoAssemblr Microfluidic System',
        specs: 'Flow Rate: 0.1 to 12 mL/min • Polydispersity Index: <0.1',
        status: 'Formulating LNP-PCSK9 therapeutic...',
        details: 'Utilizes microfluidics to mix lipid solutions with guide RNA payloads at high precision, ensuring particles are under 100nm.',
        simulationLogs: [
          'Priming lipid and aqueous microfluidic channels...',
          'Setting total flow rate (TFR) to 6.0 mL/min...',
          'Setting flow rate ratio (FRR) to 3:1 [OK]',
          'Synthesizing lipid nanoparticles...',
          'Performing dynamic light scattering (DLS) sizing...',
          'SUCCESS: Mean particle size: 78.4 nm. PDI: 0.082 [OK].'
        ]
      }
    ]
  }
];

export const VirtualLabTour: React.FC = () => {
  const [activeRoomId, setActiveRoomId] = useState('ngs-bay');
  const [runningSim, setRunningSim] = useState<string | null>(null);
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [simProgress, setSimProgress] = useState(0);

  const activeRoom = labRooms.find(r => r.id === activeRoomId) || labRooms[0];

  const startSimulation = (equipmentName: string, logs: string[]) => {
    setRunningSim(equipmentName);
    setSimLogs([]);
    setSimProgress(0);

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setSimLogs(prev => [...prev, logs[currentLogIndex]]);
        setSimProgress(Math.floor(((currentLogIndex + 1) / logs.length) * 100));
        currentLogIndex++;
      } else {
        clearInterval(interval);
      }
    }, 1200);
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-6 min-h-[500px] flex flex-col md:flex-row gap-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />

      {/* Sidebar Navigation */}
      <div className="w-full md:w-1/4 flex flex-col gap-2 z-10">
        <div className="text-xs text-cyan-electric font-mono tracking-wider uppercase mb-2">Virtual Facility</div>
        {labRooms.map(room => (
          <button
            key={room.id}
            onClick={() => {
              setActiveRoomId(room.id);
              setRunningSim(null);
            }}
            className={`w-full text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
              activeRoomId === room.id
                ? 'bg-cyan-electric/15 border-cyan-electric text-white shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                : 'bg-space-dark/20 border-white/5 text-gray-400 hover:bg-space-dark/40 hover:text-white'
            }`}
          >
            <span className="font-space font-semibold text-base">{room.name}</span>
            <span className="text-xs text-gray-500 mt-1 line-clamp-1">{room.description}</span>
          </button>
        ))}
      </div>

      {/* Main Room Display */}
      <div className="w-full md:w-3/4 flex flex-col justify-between gap-6 z-10">
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          
          {/* Room Visual Frame */}
          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden border border-white/10 relative h-[220px] md:h-auto">
            <img 
              src={activeRoom.image} 
              alt={activeRoom.name} 
              className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-space-deep via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="px-2.5 py-1 rounded-full bg-cyan-electric/20 border border-cyan-electric/40 text-cyan-electric text-[10px] font-mono uppercase">
                Facility Status: Connected
              </span>
            </div>
          </div>

          {/* Equipment Details Panel */}
          <div className="w-full md:w-1/2 flex flex-col justify-between">
            {activeRoom.equipment.map((eq, i) => (
              <div key={i} className="glass-panel border-cyan-electric/10 rounded-2xl p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-teal-neon font-mono uppercase tracking-widest">Active Instrument</span>
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
                  </div>
                  <h4 className="text-xl font-bold font-space text-white mb-2">{eq.name}</h4>
                  <div className="bg-space-deep/60 px-3 py-2 rounded-xl text-xs font-mono text-cyan-electric mb-3 border border-white/5">
                    {eq.specs}
                  </div>
                  <p className="text-sm text-gray-400 mb-4">{eq.details}</p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <div className="text-xs font-mono text-white/70">
                    <span className="text-teal-neon font-bold">Live Feed: </span>{eq.status}
                  </div>

                  <button
                    disabled={runningSim !== null}
                    onClick={() => startSimulation(eq.name, eq.simulationLogs)}
                    className={`w-full py-2.5 rounded-xl text-xs font-mono font-bold transition-all ${
                      runningSim === eq.name
                        ? 'bg-teal-neon/10 border border-teal-neon/30 text-teal-neon'
                        : 'bg-cyan-electric text-space-dark hover:bg-cyan-electric/80 shadow-[0_0_10px_rgba(0,229,255,0.25)]'
                    }`}
                  >
                    {runningSim === eq.name ? 'Simulation Running...' : 'Execute Laboratory Run Simulation'}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Live Terminal Output Console */}
        <AnimatePresence>
          {runningSim && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="bg-space-deep/90 border border-teal-neon/20 rounded-2xl p-5 font-mono text-xs text-left"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-3">
                <span className="text-teal-neon font-bold">INSTRUMENT CONSOLE TERMINAL // {runningSim.toUpperCase()}</span>
                <span className="text-cyan-electric">{simProgress}%</span>
              </div>
              
              {/* Progress bar */}
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-3">
                <motion.div 
                  className="bg-teal-neon h-full" 
                  initial={{ width: '0%' }}
                  animate={{ width: `${simProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Console log list */}
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-2">
                {simLogs.map((log, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex items-start gap-2 ${
                      log.includes('SUCCESS') 
                        ? 'text-teal-neon font-bold' 
                        : log.includes('[OK]') 
                          ? 'text-cyan-electric' 
                          : 'text-gray-400'
                    }`}
                  >
                    <span>&gt;</span>
                    <span>{log}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default VirtualLabTour;
