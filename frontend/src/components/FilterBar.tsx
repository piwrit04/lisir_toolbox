import React from 'react';
import { Search, Filter, LucideIcon } from 'lucide-react';

export interface FilterOption {
  id: string;
  label: string;
  icon: LucideIcon;
  color?: string;
  bgClass?: string;
  image?: string;
}

interface FilterBarProps {
  filters: FilterOption[];
  activeFilter: string;
  onFilterChange: (id: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterLabel?: string;
  searchPlaceholder?: string;
}

export function FilterBar({
  filters,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  filterLabel = '属性',
  searchPlaceholder = '搜索角色...'
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-[24px] px-5 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0 w-full max-w-full flex-1 px-1 sm:px-0 overflow-hidden">
        <div className="flex items-center gap-2 text-slate-500 font-bold text-sm shrink-0 pt-1 sm:pt-0 sm:pl-2">
          <Filter className="w-4 h-4 text-primary" />
          <span className="leading-none tracking-wider">{filterLabel}</span>
        </div>
        
        {/* Filter Buttons Scrollable Container */}
        <div 
          className="flex items-center gap-2 overflow-x-auto scrollbar-none w-full whitespace-nowrap pb-2 sm:pb-0"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            
            if (filter.id === 'all') {
              return (
                <button 
                  key={filter.id}
                  onClick={() => onFilterChange(filter.id)}
                  className={`inline-flex items-center justify-center px-5 py-1.5 rounded-full text-sm font-bold transition-all duration-300 shrink-0 ${
                    isActive 
                      ? 'bg-primary text-white shadow-md shadow-primary/20' 
                      : 'bg-transparent text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {filter.label}
                </button>
              );
            }

            return (
              <button 
                key={filter.id}
                onClick={() => onFilterChange(filter.id)}
                className={`inline-flex items-center gap-0.5 px-4 py-1.5 rounded-full text-sm font-bold transition-all duration-300 border shrink-0 ${
                  isActive 
                    ? 'bg-slate-50 border-slate-300 text-slate-800 shadow-sm' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                {filter.image ? (
                  <img src={filter.image} alt={filter.label} className="w-5 h-5 object-contain" />
                ) : (
                  <filter.icon className={`w-5 h-5 ${filter.color || 'text-slate-400'}`} />
                )}
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Box */}
      <div className="relative shrink-0 w-full sm:w-72 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm" 
          placeholder={searchPlaceholder}
        />
      </div>
    </div>
  );
}
