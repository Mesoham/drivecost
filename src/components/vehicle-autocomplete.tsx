'use client';

import React, { useState, useRef, useEffect } from 'react';

export interface SuggestionOption {
  label: string;
  sublabel?: string;
  value: string;
}

interface AutocompleteInputProps {
  value: string;
  onChange: (val: string) => void;
  suggestions: SuggestionOption[];
  onSelectSuggestion: (opt: SuggestionOption) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export function AutocompleteInput({
  value,
  onChange,
  suggestions,
  onSelectSuggestion,
  placeholder,
  required,
  className
}: AutocompleteInputProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showDropdown = open && value.trim().length > 0 && suggestions.length > 0;

  return (
    <div ref={containerRef} className="relative">
      <input
        type="text"
        required={required}
        placeholder={placeholder}
        value={value}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        autoComplete="off"
        className={className}
      />

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl border border-black/10 dark:border-white/15 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-xl overflow-hidden max-h-56 overflow-y-auto">
          {suggestions.map((opt, idx) => (
            <button
              key={`${opt.value}-${idx}`}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onSelectSuggestion(opt);
                setOpen(false);
              }}
              className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 hover:bg-blue-500/10 dark:hover:bg-blue-500/20 transition-colors cursor-pointer border-b last:border-b-0 border-black/5 dark:border-white/5"
            >
              <span className="text-xs font-bold daylight-text-main truncate">
                {opt.label}
              </span>
              {opt.sublabel && (
                <span className="text-[10px] font-semibold daylight-text-muted shrink-0">
                  {opt.sublabel}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
