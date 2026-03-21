import React, { useState, useEffect } from 'react';
import { Search, Github, Settings, Command } from 'lucide-react';
import { GlobalSearchModal } from './GlobalSearchModal';

export function TopHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="hidden md:flex h-16 bg-white border-b border-slate-200/50 items-center px-8 shrink-0 z-30 justify-between">
        <div className="w-24"></div> {/* Spacer to balance the right side */}
        <div className="w-full max-w-md">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="group relative w-full flex items-center justify-between pl-4 pr-2 py-2 bg-white border border-slate-200 hover:border-primary/40 rounded-full text-sm transition-all hover:shadow-[0_0_15px_rgba(238,112,147,0.15)]"
          >
            <div className="flex items-center gap-2 text-slate-400 group-hover:text-primary transition-colors">
              <Search className="w-4 h-4" />
              <span className="text-slate-400 group-hover:text-slate-500 transition-colors">搜索...</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full border border-slate-200 bg-slate-50 text-[10px] font-medium text-slate-400 group-hover:border-primary/20 group-hover:text-primary/70 transition-colors">
              <Command className="w-3 h-3" />
              <span>K</span>
            </div>
          </button>
        </div>
        <div className="flex items-center gap-2 w-24 justify-end text-slate-400">
          <button className="p-2 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors" title="GitHub">
            <Github className="w-5 h-5" />
          </button>
          <button className="p-2 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors" title="设置">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <GlobalSearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
    </>
  );
}
