import { useState, useEffect } from 'react';
import { fetchGrokGuide } from '../api/client';
import { Brain, X, Loader2, RefreshCw } from 'lucide-react';

interface GrokGuidePanelProps {
  source: string;
  destination: string;
  distanceKm: number;
  travelTimeMin: number;
  trafficMode: string;
  algorithm: string;
  path: string[];
  onClose: () => void;
}

/**
 * A custom lightweight Markdown formatter to style headers, lists, bold text, and code chips.
 */
function renderMarkdown(text: string) {
  if (!text) return null;
  
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    let trimmed = line.trim();
    if (trimmed === '') return <div key={idx} className="h-2" />;

    // Headers
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={idx} className="text-sm font-bold text-[#00ff88] mt-4 mb-2 tracking-wide uppercase flex items-center gap-1.5 border-b border-[#00ff88]/10 pb-1">
          {trimmed.slice(4)}
        </h3>
      );
    }
    if (trimmed.startsWith('#### ')) {
      return (
        <h4 key={idx} className="text-xs font-bold text-white mt-3 mb-1 uppercase tracking-wider">
          {trimmed.slice(5)}
        </h4>
      );
    }

    // List items
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      const content = parseInlineFormatting(trimmed.slice(2));
      return (
        <li key={idx} className="ml-4 list-disc text-xs text-slate-300 leading-relaxed mb-1">
          {content}
        </li>
      );
    }

    // Paragraph
    const parsedLine = parseInlineFormatting(trimmed);
    return (
      <p key={idx} className="text-xs text-slate-300 leading-relaxed mb-2">
        {parsedLine}
      </p>
    );
  });
}

function parseInlineFormatting(text: string) {
  const parts: React.ReactNode[] = [];
  let index = 0;
  
  // Simple regex parser for bold (**) and code chips (`)
  const regex = /(\*\*|`)(.*?)\1/g;
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    // Add text before match
    if (match.index > index) {
      parts.push(text.slice(index, match.index));
    }
    
    const type = match[1];
    const content = match[2];
    
    if (type === '**') {
      parts.push(<strong key={match.index} className="font-bold text-white">{content}</strong>);
    } else if (type === '`') {
      parts.push(
        <code key={match.index} className="bg-emerald-950/30 text-[#00ff88] font-mono text-[10px] px-1.5 py-0.5 rounded border border-[#00ff88]/10">
          {content}
        </code>
      );
    }
    
    index = regex.lastIndex;
  }
  
  if (index < text.length) {
    parts.push(text.slice(index));
  }
  
  return parts.length > 0 ? parts : text;
}

export default function GrokGuidePanel({
  source,
  destination,
  distanceKm,
  travelTimeMin,
  trafficMode,
  algorithm,
  path,
  onClose
}: GrokGuidePanelProps) {
  const [guide, setGuide] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGuide = async () => {
    setLoading(true);
    setError(null);
    try {
      const data: any = await fetchGrokGuide(
        source,
        destination,
        distanceKm,
        travelTimeMin,
        trafficMode,
        algorithm,
        path
      );
      if (data.success) {
        setGuide(data.guide);
      } else {
        throw new Error(data.error || 'Failed to fetch AI guide.');
      }
    } catch (err: any) {
      setError(err.message || 'Network error.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuide();
  }, [source, destination, distanceKm, travelTimeMin, trafficMode, algorithm]);

  return (
    <div className="directions-panel max-h-[85vh] border-emerald-500/25 shadow-[0_0_30px_rgba(0,255,136,0.1)]">
      {/* Header */}
      <div className="dp-header flex items-center justify-between border-b border-emerald-500/10 pb-3">
        <div className="dp-title-row flex items-center gap-2">
          <Brain className="w-5 h-5 text-[#00ff88] animate-pulse" />
          <div>
            <div className="dp-title text-white font-bold text-sm tracking-wider">GROK AI TRAVEL COMPANION</div>
            <div className="text-[9px] text-muted-foreground uppercase font-mono tracking-widest mt-0.5">
              xAI Route Insights
            </div>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="text-muted-foreground hover:text-white transition-colors p-1"
          title="Close AI Panel"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body Content */}
      <div className="dp-steps flex-1 overflow-y-auto px-5 py-4 scrollbar-thin scrollbar-thumb-primary/20">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 select-none">
            <Loader2 className="w-8 h-8 text-[#00ff88] animate-spin" />
            <div className="text-center">
              <p className="text-xs text-[#00ff88] font-bold uppercase tracking-widest">Grok is analyzing...</p>
              <p className="text-[10px] text-muted-foreground mt-1">Retrieving Bengaluru landmarks & traffic data</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
            <span className="text-2xl">⚠️</span>
            <div className="text-xs text-red-400 font-semibold px-4">{error}</div>
            <button
              onClick={fetchGuide}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00ff88]/10 hover:bg-[#00ff88]/20 border border-[#00ff88]/20 text-[#00ff88] text-[10px] uppercase font-bold rounded tracking-wider mt-2 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try Again
            </button>
          </div>
        ) : (
          <div className="animate-[fadeIn_0.35s_ease-out]">
            {renderMarkdown(guide)}
          </div>
        )}
      </div>

      {/* Footer Info Badge */}
      <div className="bg-black/45 border-t border-emerald-500/10 px-5 py-2.5 flex items-center justify-between text-[9px] text-muted-foreground font-mono uppercase tracking-wider">
        <span>Model: grok-beta</span>
        <span>© Namma Bengaluru GPS</span>
      </div>
    </div>
  );
}
