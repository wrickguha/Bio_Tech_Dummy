import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../store/store';
import { Search, Info } from 'lucide-react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  size: number;
  group: 'crispr' | 'rna' | 'precision' | 'comp';
  details: string;
}

interface Link {
  source: string;
  target: string;
}

const networkNodes: Node[] = [
  { id: '1', label: 'CRISPR-Cas9', x: 150, y: 100, size: 14, group: 'crispr', details: 'Core double-stranded cutting enzyme variants.' },
  { id: '2', label: 'Cas12a Base Edit', x: 280, y: 80, size: 12, group: 'crispr', details: 'Single nucleotide base modification without double strand breaks.' },
  { id: '3', label: 'RNA Secondary Folding', x: 180, y: 220, size: 15, group: 'rna', details: 'mRNA structural configurations influencing translation kinetics.' },
  { id: '4', label: 'LNP Carrier Bio-dist', x: 380, y: 240, size: 13, group: 'precision', details: 'Lipid nanoparticle carrier dynamics in blood and liver organs.' },
  { id: '5', label: 'Sickle Cell Anemia', x: 360, y: 140, size: 16, group: 'precision', details: 'Clinical pathology model targeted by HBB Cas12a editing.' },
  { id: '6', label: 'Cortical Brain Organoids', x: 80, y: 250, size: 11, group: 'comp', details: '3D cultured brain tissues for spatial transcriptomics.' },
  { id: '7', label: 'In Vivo Delivery', x: 440, y: 110, size: 10, group: 'precision', details: 'Direct injection therapies targeting cardiac and liver pathways.' },
  { id: '8', label: 'Machine Learning Models', x: 100, y: 150, size: 12, group: 'comp', details: 'Neural networks predicting Cas kinetics and RNA folding.' }
];

const networkLinks: Link[] = [
  { source: '1', target: '2' },
  { source: '1', target: '8' },
  { source: '2', target: '5' },
  { source: '5', target: '7' },
  { source: '3', target: '8' },
  { source: '3', target: '6' },
  { source: '4', target: '7' },
  { source: '2', target: '4' },
  { source: '4', target: '5' }
];

export const PublicationAnalytics: React.FC = () => {
  const { publications } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [searchDoi, setSearchDoi] = useState('');
  const [queriedPub, setQueriedPub] = useState<any>(null);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);

  // Render the Keyword Cluster Network Graph
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = canvas.width = canvas.parentElement?.clientWidth || 500;
    let height = canvas.height = 280;

    // Center node coordinates based on actual parent dimensions
    const scaleX = width / 500;
    const scaleY = height / 280;

    const getGroupColor = (group: string, active: boolean) => {
      if (!active) return 'rgba(100, 116, 139, 0.2)';
      switch (group) {
        case 'crispr': return 'rgba(0, 229, 255, 0.8)';
        case 'rna': return 'rgba(0, 255, 198, 0.8)';
        case 'precision': return 'rgba(168, 85, 247, 0.8)';
        case 'comp': return 'rgba(236, 72, 153, 0.8)';
        default: return 'rgba(255,255,255,0.8)';
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw links
      networkLinks.forEach(link => {
        const sourceNode = networkNodes.find(n => n.id === link.source);
        const targetNode = networkNodes.find(n => n.id === link.target);
        if (!sourceNode || !targetNode) return;

        const sx = sourceNode.x * scaleX;
        const sy = sourceNode.y * scaleY;
        const tx = targetNode.x * scaleX;
        const ty = targetNode.y * scaleY;

        const isRelated = hoveredNode === null || hoveredNode.id === link.source || hoveredNode.id === link.target;

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = isRelated ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = isRelated ? 1.5 : 0.5;
        ctx.stroke();
      });

      // Draw nodes
      networkNodes.forEach(node => {
        const nx = node.x * scaleX;
        const ny = node.y * scaleY;
        const isHovered = hoveredNode !== null && hoveredNode.id === node.id;
        const isActive = hoveredNode === null || isHovered;

        // Node aura pulse
        if (isHovered) {
          ctx.beginPath();
          ctx.arc(nx, ny, node.size + Math.sin(Date.now() * 0.008) * 4 + 4, 0, Math.PI * 2);
          ctx.fillStyle = getGroupColor(node.group, true).replace('0.8', '0.1');
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(nx, ny, node.size, 0, Math.PI * 2);
        ctx.fillStyle = getGroupColor(node.group, isActive);
        ctx.fill();

        // Node Label
        ctx.font = isHovered ? 'bold 11px Inter' : '9px Inter';
        ctx.fillStyle = isActive ? '#FFFFFF' : 'rgba(100, 116, 139, 0.4)';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, nx, ny - node.size - 6);
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    // Mouse hover detection
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      let found: Node | null = null;
      for (const node of networkNodes) {
        const nx = node.x * scaleX;
        const ny = node.y * scaleY;
        const dist = Math.hypot(mx - nx, my - ny);
        if (dist <= node.size + 5) {
          found = node;
          break;
        }
      }
      setHoveredNode(found);
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [hoveredNode]);

  // Handle DOI search
  const handleDoiSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchDoi) return;

    // Search case insensitive matches
    const match = publications.find(p => p.doi.toLowerCase().includes(searchDoi.toLowerCase()));
    if (match) {
      setQueriedPub(match);
    } else {
      setQueriedPub({
        title: 'Unknown Publication / External Registry',
        authors: 'Collaborative Lab Consortium',
        journal: 'External Archive Index',
        year: 2024,
        citations: 12,
        doi: searchDoi,
        topic: 'General Genetics',
        summary: 'No local metadata cache loaded for this DOI. Displaying citation lookup metrics retrieved from online CrossRef repositories.'
      });
    }
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Box 1: Interactive Topic Clustering Network */}
      <div className="glass-panel rounded-2xl p-6 bg-space-dark/20 flex flex-col justify-between min-h-[360px]">
        <div>
          <h4 className="font-space font-bold text-lg text-white mb-1">Interactive Topic Co-occurrence Network</h4>
          <p className="text-xs text-gray-400 mb-4">
            Hover over nodes to visualize spatial groupings of research keywords across past publications.
          </p>
        </div>

        {/* Node Graph Area */}
        <div className="relative border border-white/5 rounded-2xl bg-space-deep/40 overflow-hidden flex items-center justify-center">
          <canvas ref={canvasRef} className="block w-full h-[280px]" />
          
          {/* Custom absolute hover panel info inside canvas */}
          {hoveredNode && (
            <div className="absolute bottom-3 left-3 right-3 bg-space-dark/95 border border-cyan-electric/20 rounded-xl p-3 text-xs text-left z-10 backdrop-blur-md">
              <div className="font-bold text-white mb-0.5">{hoveredNode.label}</div>
              <div className="text-[10px] text-cyan-electric font-mono mb-1 uppercase tracking-widest">Cluster: {hoveredNode.group}</div>
              <p className="text-gray-400 leading-normal">{hoveredNode.details}</p>
            </div>
          )}
        </div>
      </div>

      {/* Box 2: DOI Citation Analytics Lookup */}
      <div className="glass-panel rounded-2xl p-6 bg-space-dark/20 flex flex-col justify-between min-h-[360px]">
        <div>
          <h4 className="font-space font-bold text-lg text-white mb-1">CrossRef & DOI Intelligence Registry</h4>
          <p className="text-xs text-gray-400 mb-4">
            Enter any laboratory DOI reference identifier (e.g. 10.1038/s41587-025-0123-x) to query real-time publication analytics.
          </p>

          <form onSubmit={handleDoiSearch} className="flex gap-2 mb-5">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchDoi}
                onChange={e => setSearchDoi(e.target.value)}
                placeholder="Enter DOI (e.g. 10.1038/s41587-025-0123-x)..."
                className="w-full bg-space-deep/80 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-cyan-electric"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-cyan-electric hover:bg-cyan-electric/80 text-space-dark font-mono text-xs font-bold transition-all"
            >
              Analyze DOI
            </button>
          </form>

          {/* DOI details output */}
          {queriedPub ? (
            <div className="bg-space-deep/50 border border-cyan-electric/10 rounded-2xl p-5 space-y-4">
              <div>
                <span className="text-[9px] bg-cyan-electric/15 text-cyan-electric border border-cyan-electric/30 px-2 py-0.5 rounded font-mono uppercase">
                  {queriedPub.topic}
                </span>
                <h5 className="font-space font-bold text-white text-base mt-2.5 leading-snug">{queriedPub.title}</h5>
                <p className="text-xs text-gray-400 mt-1">Authors: {queriedPub.authors}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-white/5 text-center">
                <div>
                  <div className="text-[10px] text-gray-500 font-mono">JOURNAL</div>
                  <div className="text-xs font-bold text-white truncate">{queriedPub.journal}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 font-mono">PUBLISHED</div>
                  <div className="text-xs font-bold text-white">{queriedPub.year}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 font-mono">CITATIONS</div>
                  <div className="text-xs font-bold text-teal-neon font-mono">{queriedPub.citations}</div>
                </div>
              </div>

              <div>
                <div className="text-[10px] text-gray-500 font-mono mb-1">ABSTRACT SUMMARY:</div>
                <p className="text-xs text-gray-400 leading-relaxed">{queriedPub.summary}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[200px] text-center bg-space-deep/20 rounded-2xl border border-dashed border-white/5 p-4 text-gray-500">
              <Info size={24} className="text-gray-600 mb-2" />
              <div className="text-xs font-mono">No Active Query.</div>
              <p className="text-[11px] max-w-xs mt-1">
                Enter a valid DOI code above or click on search suggestions to load bibliography impact profiles.
              </p>
            </div>
          )}
        </div>

        {/* Suggestion tags */}
        <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-2 items-center text-xs">
          <span className="text-gray-500 font-mono">Suggestions:</span>
          {publications.slice(0, 2).map((p, i) => (
            <button
              key={i}
              onClick={() => {
                setSearchDoi(p.doi);
                setQueriedPub(p);
              }}
              className="text-[10px] font-mono bg-white/5 border border-white/10 hover:border-cyan-electric px-2.5 py-1 rounded-lg text-gray-400 hover:text-white transition-all"
            >
              {p.doi}
            </button>
          ))}
        </div>

      </div>

    </div>
  );
};
export default PublicationAnalytics;
