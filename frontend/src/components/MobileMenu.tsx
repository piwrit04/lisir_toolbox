import React from 'react';
import { User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navGroups } from '../constants';

interface MobileMenuProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  activeNav: string;
}

export function MobileMenu({ isMobileMenuOpen, setIsMobileMenuOpen, activeNav }: MobileMenuProps) {
  if (!isMobileMenuOpen) return null;

  return (
    <div className="md:hidden fixed inset-0 z-50 bg-white pt-16 flex flex-col">
      <div className="p-4">
        <nav className="space-y-6 mt-4">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-2">
              {group.title && (
                <div className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 mt-4 first:mt-0">
                  {group.title}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <Link
                    key={item.id}
                    to={`/${item.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`group flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-primary text-white shadow-md shadow-primary/20 font-bold' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 font-medium'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
                    <span className="leading-none -mt-px">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-6 border-t border-slate-100">
        <button className="flex items-center gap-4 w-full px-4 py-4 rounded-xl text-text-main bg-surface-alt">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
            <User className="w-6 h-6 text-slate-500" />
          </div>
          <span className="font-medium text-lg leading-none -mt-px">登录 / 注册</span>
        </button>
      </div>
    </div>
  );
}
