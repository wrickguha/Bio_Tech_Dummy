import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../store/store';
import { translations } from '../../store/translations';
import { Send, Bot, User, Sparkles } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  citations?: { source: string; doi?: string }[];
}

export const AIResearchAssistant: React.FC = () => {
  const { language } = useApp();
  const t = translations[language];

  const [input, setInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      text: 'Greetings. I am the Chen Genomics AI Assistant, indexed on all publications, patents, and active projects in our laboratory database. You can ask me questions about CRISPR Cas variants, RNA secondary folding structures, LNP formulation metrics, or request summaries of recent publications.',
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'What is CRISPR-Cas12a base editing?',
    'Summarize the lab\'s latest Science paper.',
    'Explain how brain organoids are used in RNA research.',
    'What clinical trials does the lab coordinate?'
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const queryMockAI = (query: string): ChatMessage => {
    const q = query.toLowerCase();
    
    if (q.includes('crispr') || q.includes('cas12') || q.includes('base edit')) {
      return {
        sender: 'assistant',
        text: 'Our lab has developed an optimized CRISPR-Cas12a base-editing platform. In our latest work, we utilized this system to modify human Hematopoietic Stem and Progenitor Cells (HSPCs) to treat hemoglobinopathies like Sickle Cell Anemia and Beta-Thalassemia. The system corrects sickle mutations with up to 88% efficiency while maintaining cell viability above 90% and showing near-zero off-target editing.',
        citations: [
          { source: 'Chen et al., Nature Biotechnology (2025)', doi: '10.1038/s41587-025-0123-x' },
          { source: 'Tanaka et al., Cell (2023)', doi: '10.1016/j.cell.2023.09.004' }
        ]
      };
    }

    if (q.includes('science') || q.includes('organoid') || q.includes('rna structure') || q.includes('secondary')) {
      return {
        sender: 'assistant',
        text: 'In our 2024 Science publication, we introduced single-molecule spatial RNA structure profiling. Applied to human cortical brain organoids, we resolved how mRNA secondary folding configurations dynamically alter during neural development. We discovered that structural loops on specific neurodevelopmental transcripts control splicing pathways, dictating when progenitor stem cells differentiate into mature cortical layers.',
        citations: [
          { source: 'Chen & Dupont, Science (2024)', doi: '10.1126/science.adn4382' }
        ]
      };
    }

    if (q.includes('lnp') || q.includes('delivery') || q.includes('pcsk9') || q.includes('lipid')) {
      return {
        sender: 'assistant',
        text: 'For therapeutic translation, we formulate custom lipid nanoparticles (LNPs) using microfluidics. We demonstrated single-dose in vivo delivery of cytosine base editors targeting the PCSK9 gene in non-human primates, achieving a stable 70% reduction in serum LDL-C (cholesterol) levels sustained for over 24 months without adverse toxicological side effects.',
        citations: [
          { source: 'Kumar et al., Nature Medicine (2023)', doi: '10.1038/s41591-023-08819-y' }
        ]
      };
    }

    if (q.includes('trial') || q.includes('clinical') || q.includes('disease') || q.includes('thalassemia')) {
      return {
        sender: 'assistant',
        text: 'Currently, the laboratory coordinates two active translational research pipelines targeting clinical applications:\n\n1. **HbS-Edit (IND Cleared)**: A Phase I trial evaluating autologous transplantation of HSPCs edited using Cas12a base editors to reactivate fetal hemoglobin expression.\n2. **LNP-PCSK9 (Preclinical)**: Formulations in safety profiling cycles to lower serum LDL-C levels through direct liver gene knockdown.',
        citations: [
          { source: 'Chen et al., Nature Biotechnology (2025)', doi: '10.1038/s41587-025-0123-x' }
        ]
      };
    }

    return {
      sender: 'assistant',
      text: 'I found matching indices regarding our molecular biology research. Our laboratory concentrates on bridging computational genomes, CRISPR nucleases engineering, and lipid nanoparticle transport systems. For specific details, please specify if you are querying CRISPR editing, RNA folding dynamics, LNP formulation assays, or clinical trials.',
      citations: [
        { source: 'Chen Research Lab Annual Review (2025)' }
      ]
    };
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = { sender: 'user', text };
    setChatHistory(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = queryMockAI(text);
      setChatHistory(prev => [...prev, response]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-6 min-h-[550px] flex flex-col justify-between relative overflow-hidden bg-space-dark/10">
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-cyan-electric/15 pb-4 mb-4 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cyan-electric/10 border border-cyan-electric/30 flex items-center justify-center">
            <Bot className="text-cyan-electric" size={20} />
          </div>
          <div>
            <h4 className="font-space font-bold text-white text-base leading-none mb-1">{t.ai_header}</h4>
            <span className="text-[10px] text-teal-neon font-mono flex items-center gap-1.5 uppercase">
              <span className="w-1.5 h-1.5 bg-teal-neon rounded-full animate-ping" />
              Direct database index synced
            </span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <span className="text-[10px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-gray-400 font-mono">
            Model: Llama-3-Science-Core
          </span>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 max-h-[380px] pr-2 no-scrollbar z-10 py-2">
        {chatHistory.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            }`}
          >
            {/* Sender avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
              msg.sender === 'user'
                ? 'bg-purple-500/10 border-purple-500/30 text-purple-400'
                : 'bg-cyan-electric/10 border-cyan-electric/30 text-cyan-electric'
            }`}>
              {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>

            {/* Bubble content */}
            <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-purple-500/15 border border-purple-500/25 text-white rounded-tr-none'
                : 'bg-space-dark/80 border border-cyan-electric/10 text-gray-300 rounded-tl-none'
            }`}>
              <div className="whitespace-pre-line">{msg.text}</div>

              {/* Citations block */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3.5 pt-2 border-t border-cyan-electric/10 space-y-1">
                  <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Citations & References:</div>
                  {msg.citations.map((cite, i) => (
                    <div key={i} className="text-[11px] font-mono text-cyan-electric/90 flex items-center gap-1.5">
                      <Sparkles size={8} className="text-teal-neon" />
                      <span>{cite.source}</span>
                      {cite.doi && (
                        <span className="text-gray-500 text-[10px]">({cite.doi})</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing simulator */}
        {isTyping && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-full bg-cyan-electric/10 border border-cyan-electric/30 flex items-center justify-center text-cyan-electric shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-space-dark/80 border border-cyan-electric/10 p-4 rounded-2xl rounded-tl-none">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-cyan-electric/60 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-cyan-electric/60 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 bg-cyan-electric/60 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested questions or input bar */}
      <div className="z-10 mt-4 pt-3 border-t border-cyan-electric/15">
        {chatHistory.length === 1 && (
          <div className="mb-4">
            <div className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-2 flex items-center gap-1">
              <Sparkles size={12} className="text-teal-neon" />
              {t.ai_suggested}:
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {suggestedQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="text-left p-2.5 rounded-xl bg-space-deep/60 border border-white/5 hover:border-cyan-electric/30 hover:bg-space-dark/60 text-xs text-gray-400 hover:text-white transition-all font-sans"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={t.ai_placeholder}
            className="flex-1 bg-space-deep/80 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-cyan-electric"
          />
          <button
            type="submit"
            className="p-3 bg-cyan-electric hover:bg-cyan-electric/80 text-space-dark rounded-xl flex items-center justify-center transition-all shadow-[0_0_10px_rgba(0,229,255,0.3)]"
          >
            <Send size={16} />
          </button>
        </form>
      </div>

    </div>
  );
};
export default AIResearchAssistant;
