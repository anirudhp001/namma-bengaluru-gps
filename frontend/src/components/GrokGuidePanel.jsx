import { useState, useEffect } from 'react';
import { fetchGrokGuide } from '../api/client';

function renderMarkdown(text) {
  if (!text) return null;
  
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    let trimmed = line.trim();
    if (trimmed === '') return <div key={idx} style={{ height: '6px' }} />;

    // Headers
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={idx} className="grok-h3">
          {trimmed.slice(4)}
        </h3>
      );
    }
    if (trimmed.startsWith('#### ')) {
      return (
        <h4 key={idx} className="grok-h4">
          {trimmed.slice(5)}
        </h4>
      );
    }

    // List items
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      const content = parseInlineFormatting(trimmed.slice(2));
      return (
        <li key={idx} className="grok-li">
          {content}
        </li>
      );
    }

    // Paragraph
    const parsedLine = parseInlineFormatting(trimmed);
    return (
      <p key={idx} className="grok-p">
        {parsedLine}
      </p>
    );
  });
}

function parseInlineFormatting(text) {
  const parts = [];
  let index = 0;
  
  const regex = /(\*\*|`)(.*?)\1/g;
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    if (match.index > index) {
      parts.push(text.slice(index, match.index));
    }
    
    const type = match[1];
    const content = match[2];
    
    if (type === '**') {
      parts.push(<strong key={match.index} className="grok-bold">{content}</strong>);
    } else if (type === '`') {
      parts.push(
        <code key={match.index} className="grok-code">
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
}) {
  const [guide, setGuide] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGuide = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchGrokGuide(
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
    } catch (err) {
      setError(err.message || 'Network error.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuide();
  }, [source, destination, distanceKm, travelTimeMin, trafficMode, algorithm]);

  return (
    <div className="directions-panel grok-panel">
      {/* Header */}
      <div className="dp-header grok-header">
        <div className="dp-title-row">
          <span className="grok-brain-icon">🧠</span>
          <div>
            <div className="dp-title grok-title">GROK AI TRAVEL COMPANION</div>
            <div className="grok-subtitle">xAI Route Insights</div>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="dp-close-btn grok-close-btn"
          title="Close AI Panel"
        >
          ×
        </button>
      </div>

      {/* Body Content */}
      <div className="dp-steps grok-body">
        {loading ? (
          <div className="grok-loading">
            <div className="grok-spinner"></div>
            <div className="grok-loading-text">Grok is analyzing...</div>
            <div className="grok-loading-sub">Retrieving Bengaluru landmarks & traffic data</div>
          </div>
        ) : error ? (
          <div className="grok-error">
            <span className="grok-error-icon">⚠️</span>
            <div className="grok-error-msg">{error}</div>
            <button
              onClick={fetchGuide}
              className="grok-retry-btn"
            >
              ↺ Try Again
            </button>
          </div>
        ) : (
          <div className="grok-content">
            {renderMarkdown(guide)}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="grok-footer">
        <span>Model: grok-beta</span>
        <span>© Namma Bengaluru GPS</span>
      </div>
    </div>
  );
}
