import React from 'react';
import { Search, Github, Settings } from 'lucide-react';

export function TopHeader() {
  return (
    <header className="hidden md:flex h-16 bg-white border-b border-slate-200/50 items-center px-8 shrink-0 z-30 justify-between">
      <div className="w-24"></div> {/* Spacer to balance the right side */}
      <div className="w-full max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="搜索全站内容..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-100/50 border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>
      <div className="flex items-center gap-2 w-24 justify-end text-slate-400">
        <button className="p-2 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors" title="GitHub">
          <Github className="w-5 h-5" />
        </button>
        <button className="p-2 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors" title="设置">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
