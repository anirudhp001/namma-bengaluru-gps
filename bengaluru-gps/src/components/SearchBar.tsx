import React, { useState, useRef, useEffect } from 'react';

interface SearchBarProps {
  id?: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  nodes: string[];
  disabled?: boolean;
  icon?: React.ReactNode;
}

export default function SearchBar({ id, label, value, onChange, placeholder = 'Search...', nodes, disabled, icon }: SearchBarProps) {
  const [query, setQuery] = useState(value || '');
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef  = useRef<HTMLUListElement>(null);

  // Sync external value
  useEffect(() => { setQuery(value || ''); }, [value]);

  const filtered = nodes.filter(loc =>
    loc.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);

  const select = (loc: string) => {
    setQuery(loc);
    onChange(loc);
    setOpen(false);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) { if (e.key === 'ArrowDown') setOpen(true); return; }
    if (e.key === 'ArrowDown')  setHighlighted(h => Math.min(h + 1, filtered.length - 1));
    if (e.key === 'ArrowUp')    setHighlighted(h => Math.max(h - 1, 0));
    if (e.key === 'Enter')      { if (filtered[highlighted]) select(filtered[highlighted]); }
    if (e.key === 'Escape')     setOpen(false);
  };

  return (
    <div className="sb-wrap relative">
      <label className="sb-label text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1 block">{icon} {label}</label>
      <div className="sb-input-row relative flex items-center">
        <input
          id={id}
          ref={inputRef}
          className="sb-input text-white bg-black/45 border border-emerald-500/20 rounded-lg px-3 py-2 w-full text-xs focus:outline-none focus:border-primary transition-colors"
          type="text"
          value={query}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          onChange={e => { setQuery(e.target.value); setOpen(true); setHighlighted(0); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          onKeyDown={handleKey}
        />
        {query && !disabled && (
          <button 
            className="sb-clear absolute right-3 text-muted-foreground hover:text-white text-sm" 
            onClick={() => { setQuery(''); onChange(''); inputRef.current?.focus(); }}
          >
            ×
          </button>
        )}
      </div>
      {open && filtered.length > 0 && (
        <ul className="sb-dropdown absolute bg-black/95 border border-emerald-500/20 rounded-lg mt-1 w-full max-h-48 overflow-y-auto z-30 shadow-xl" ref={listRef}>
          {filtered.map((loc, i) => {
            const idx = loc.toLowerCase().indexOf(query.toLowerCase());
            const before = loc.slice(0, idx);
            const match  = loc.slice(idx, idx + query.length);
            const after  = loc.slice(idx + query.length);
            return (
              <li
                key={loc}
                className={`sb-item flex items-center gap-2 px-3 py-2 text-xs cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors ${i === highlighted ? 'bg-primary/10 text-primary font-bold' : 'text-muted-foreground'}`}
                onMouseDown={() => select(loc)}
                onMouseEnter={() => setHighlighted(i)}
              >
                <span className="sb-item-icon">📍</span>
                <span>{before}<strong>{match}</strong>{after}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
