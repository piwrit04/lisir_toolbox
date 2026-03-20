import React from 'react';
import { Search, Filter, Check, LucideIcon } from 'lucide-react';

export interface FilterOption {
  id: string;
  label: string;
  icon: LucideIcon;
  color?: string;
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
  filterLabel = '属性筛选',
  searchPlaceholder = '搜索...'
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-[24px] sm:rounded-full p-2.5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0 w-full max-w-full flex-1 px-1 sm:px-0 overflow-hidden">
        <div className="flex items-center gap-1.5 text-text-muted font-bold text-sm uppercase tracking-wider shrink-0 pt-1 sm:pt-0 sm:pl-2">
          <Filter className="w-4 h-4 text-primary" />
          <span className="leading-none -mt-[1px]">{filterLabel}</span>
        </div>
        
        {/* Filter Buttons Scrollable Container */}
        <div 
          className="overflow-x-auto scrollbar-thin w-full whitespace-nowrap pb-2 sm:pb-0"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;
            return (
              <button 
                key={filter.id}
                onClick={() => onFilterChange(filter.id)}
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[15px] font-medium transition-all duration-300 border focus:outline-none shrink-0 mr-2 last:mr-0 align-middle ${
                  isActive 
                    ? 'bg-primary text-white border-primary' 
                    : 'bg-surface-alt text-text-main hover:bg-slate-200 border-transparent hover:border-slate-300'
                }`}
              >
                {isActive && filter.id === 'all' ? (
                  <Check className="w-[18px] h-[18px]" />
                ) : (
                  <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-white' : filter.color}`} />
                )}
                <span className="leading-none -mt-[1px]">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Box */}
      <div className="relative shrink-0 w-full sm:w-64 group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-text-light group-focus-within:text-primary transition-colors" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="block w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-full leading-5 bg-surface-alt placeholder-text-light focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm" 
          placeholder={searchPlaceholder}
        />
      </div>
    </div>
  );
}
