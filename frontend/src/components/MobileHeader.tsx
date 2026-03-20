import React from 'react';
import { Menu } from 'lucide-react';

interface MobileHeaderProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export function MobileHeader({ isMobileMenuOpen, setIsMobileMenuOpen }: MobileHeaderProps) {
  return (
    <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm z-40 flex items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(238,112,147,0.3)]">
          狸
        </div>
        <span className="font-black text-xl tracking-tight text-text-main -mt-[2px]">狸Sir工具箱</span>
      </div>
      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="w-10 h-10 rounded-full flex items-center justify-center text-text-main hover:bg-surface-alt"
      >
        <Menu className="w-6 h-6" />
      </button>
    </div>
  );
}
