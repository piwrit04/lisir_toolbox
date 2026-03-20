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
                <div className="px-4 text-xs font-bold text-text-light uppercase tracking-wider mb-2">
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
                    className={`flex items-center gap-4 px-4 py-4 rounded-xl font-medium text-lg transition-all ${
                      isActive 
                        ? 'bg-primary-bg text-primary' 
                        : 'text-text-muted'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isActive ? 'text-primary' : 'text-text-light'}`} />
                    <span className="leading-none -mt-[1px]">{item.label}</span>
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
          <span className="font-medium text-lg leading-none -mt-[1px]">登录 / 注册</span>
        </button>
      </div>
    </div>
  );
}
