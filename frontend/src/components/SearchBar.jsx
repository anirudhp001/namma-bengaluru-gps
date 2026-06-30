import { useState, useRef, useEffect } from 'react';

/**
 * SearchBar — Google Maps-style fuzzy autocomplete for locality names
 */
export default function SearchBar({ id, label, value, onChange, localities, disabled, icon }) {
  const [query, setQuery] = useState(value || '');
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef(null);
  const listRef  = useRef(null);

  // Sync external value
  useEffect(() => { setQuery(value || ''); }, [value]);

  const filtered = localities.filter(loc =>
    loc.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);

  const select = (loc) => {
    setQuery(loc);
    onChange(loc);
    setOpen(false);
  };

  const handleKey = (e) => {
    if (!open) { if (e.key === 'ArrowDown') setOpen(true); return; }
    if (e.key === 'ArrowDown')  setHighlighted(h => Math.min(h + 1, filtered.length - 1));
    if (e.key === 'ArrowUp')    setHighlighted(h => Math.max(h - 1, 0));
    if (e.key === 'Enter')      { select(filtered[highlighted]); }
    if (e.key === 'Escape')     setOpen(false);
  };

  return (
    <div className="sb-wrap">
      <label className="sb-label">{icon} {label}</label>
      <div className="sb-input-row">
        <input
          id={id}
          ref={inputRef}
          className="sb-input"
          type="text"
          value={query}
          placeholder={`Search locality…`}
          disabled={disabled}
          autoComplete="off"
          onChange={e => { setQuery(e.target.value); setOpen(true); setHighlighted(0); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={handleKey}
        />
        {query && !disabled && (
          <button className="sb-clear" onClick={() => { setQuery(''); onChange(''); inputRef.current?.focus(); }}>×</button>
        )}
      </div>
      {open && filtered.length > 0 && (
        <ul className="sb-dropdown" ref={listRef}>
          {filtered.map((loc, i) => {
            const idx = loc.toLowerCase().indexOf(query.toLowerCase());
            const before = loc.slice(0, idx);
            const match  = loc.slice(idx, idx + query.length);
            const after  = loc.slice(idx + query.length);
            return (
              <li
                key={loc}
                className={`sb-item ${i === highlighted ? 'highlighted' : ''}`}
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
