import React from 'react';
import { User, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navGroups } from '../constants';

interface SidebarProps {
  activeNav: string;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ activeNav, isSidebarCollapsed, setIsSidebarCollapsed }: SidebarProps) {
  return (
    <aside className={`hidden md:flex flex-col h-full bg-white border-r border-slate-100 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-40 transition-all duration-300 ${isSidebarCollapsed ? 'w-[72px]' : 'w-64'} shrink-0`}>
      <div className={`py-6 flex items-center ${isSidebarCollapsed ? 'justify-center px-0' : 'pl-6 pr-4 justify-between'}`}>
        {!isSidebarCollapsed && (
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 shrink-0 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-[0_0_15px_rgba(238,112,147,0.3)]">
              狸
            </div>
            <span className="font-black text-2xl tracking-tight text-text-main whitespace-nowrap -mt-[2px]">狸Sir工具箱</span>
          </div>
        )}
        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
          className={`flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ${isSidebarCollapsed ? 'w-10 h-10 rounded-xl' : 'p-1.5 rounded-lg'}`}
          title={isSidebarCollapsed ? "展开侧边栏" : "收起侧边栏"}
        >
           {isSidebarCollapsed ? <PanelLeftOpen className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
        </button>
      </div>

      <nav className={`flex-1 px-4 mt-2 overflow-y-auto hide-scrollbar ${isSidebarCollapsed ? 'space-y-2' : 'space-y-6'}`}>
        {navGroups.map((group, idx) => (
          <div key={idx} className="space-y-1">
            {isSidebarCollapsed && idx > 0 && (
              <div className="h-px bg-slate-200/60 mx-2 mb-3 mt-2" />
            )}
            {group.title && !isSidebarCollapsed && (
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
                  className={`group flex items-center ${isSidebarCollapsed ? 'justify-center w-10 h-10 p-0 mx-auto' : 'gap-3 px-4 py-3'} rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-primary text-white shadow-md shadow-primary/20 font-bold' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 font-medium'
                  }`}
                  title={isSidebarCollapsed ? item.label : undefined}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  {!isSidebarCollapsed && <span className="whitespace-nowrap leading-none -mt-[1px]">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button 
          className={`flex items-center ${isSidebarCollapsed ? 'justify-center w-10 h-10 p-0 mx-auto' : 'gap-3 px-4 py-3 w-full'} rounded-xl text-text-muted hover:bg-surface-alt hover:text-text-main transition-colors`}
          title={isSidebarCollapsed ? "登录 / 注册" : undefined}
        >
          <div className={`shrink-0 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden ${isSidebarCollapsed ? 'w-10 h-10' : 'w-8 h-8'}`}>
            <User className="w-5 h-5 text-slate-500" />
          </div>
          {!isSidebarCollapsed && <span className="font-medium text-sm whitespace-nowrap leading-none -mt-[1px]">登录 / 注册</span>}
        </button>
      </div>
    </aside>
  );
}
