import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  icon: LucideIcon;
  showProgress?: boolean;
  currentProgress?: number;
  maxProgress?: number;
  version?: string;
}

export function PageHeader({ 
  title, 
  icon: Icon, 
  showProgress = false, 
  currentProgress = 0, 
  maxProgress = 1,
  version
}: PageHeaderProps) {
  const progressPercentage = maxProgress > 0 ? (currentProgress / maxProgress) * 100 : 0;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 px-2 sm:px-4">
      <div className="flex items-center gap-2.5">
        <div className="flex items-center justify-center text-primary">
          <Icon className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-black text-text-main tracking-tight leading-none -mt-[2px]">{title}</h1>
      </div>
      
      {showProgress && (
        <div className="flex flex-col gap-1.5 w-40">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-text-main leading-none">收集进度</span>
            <div className="text-xs font-bold text-text-muted flex items-center gap-1">
              <span className="text-primary text-base leading-none">{currentProgress}</span>
              <span className="leading-none">/</span>
              <span className="leading-none">{maxProgress}</span>
            </div>
          </div>
          <div className="w-full h-2 bg-slate-200/60 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-rose-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      )}

      {version && (
        <div className="flex flex-col items-end justify-center">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5">当前版本</span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold border border-primary/20 leading-none">
            {version}
          </span>
        </div>
      )}
    </div>
  );
}
