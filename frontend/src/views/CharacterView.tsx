import React, { useState } from 'react';
import { Users, Check, Droplet, Wind, Flame, Sun, Zap, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { filters } from '../constants';
import useAppStore from '../store';
import { fuzzySearch } from '../utils/pinyinSearch';

const elementIcons: Record<string, any> = {
  hydro: Droplet,
  anemo: Wind,
  pyro: Flame,
  lumino: Sun,
  electro: Zap,
  umbro: Moon,
};

export function CharacterView() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { characters, toggleCharacterCollected } = useAppStore();
  const navigate = useNavigate();

  const toggleObtained = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCharacterCollected(id);
  };

  const handleCharacterClick = (id: string) => {
    navigate(`/characters/${id}`);
  };

  const filteredCharacters = characters
    .filter(c => {
      const matchesFilter = activeFilter === 'all' || c.element === activeFilter;
      const matchesSearch = fuzzySearch(c, searchQuery);
      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => a.id.localeCompare(b.id));

  return (
    <>
      <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-8">
        <PageHeader
          title="角色图鉴"
          subtitle="浏览和管理您的角色收藏"
          icon={Users}
          variant="progress"
          currentProgress={characters.filter(c => c.collected).length}
          maxProgress={characters.length}
        />

        <div className="mt-6">
          <FilterBar
            filters={filters}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="搜索角色..."
          />
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 pb-8 mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {filteredCharacters.map((char) => {
            return (
              <div 
                key={char.id} 
                onClick={() => handleCharacterClick(char.id)} 
                className={`relative rounded-3xl overflow-hidden aspect-3/4 group cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${!char.collected ? 'opacity-70 grayscale-[0.5] hover:grayscale-0 hover:opacity-100' : ''}`}
              >
                {/* Background Image */}
                <img 
                  src={char.cardImage || char.image} 
                  alt={char.name} 
                  className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                    char.id === 'phoxhunter' ? 'object-[center_15%]' : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-80" />

                {/* Top Right: Resonance/Constellation */}
                <div className="absolute top-3 right-3 flex items-center bg-black/20 backdrop-blur-sm rounded-full px-3 py-1.5 z-10">
                  <span className="text-xs font-bold text-white leading-none drop-shadow-lg">{char.resonance || 0}/6</span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 inset-x-0 p-4 pb-3 sm:p-5 sm:pb-4 flex items-end justify-between gap-2 z-10">
                  <div className="flex flex-col min-w-0">
                    <h3 className="font-black text-white text-lg sm:text-xl tracking-wide drop-shadow-md leading-none truncate">{char.name}</h3>
                    <p className="text-[10px] sm:text-xs text-white/80 font-bold uppercase tracking-widest mt-1.5 drop-shadow-sm leading-none truncate">{char.nameEn}</p>
                  </div>

                  {/* Collected Toggle Button */}
                  <button 
                    onClick={(e) => toggleObtained(e, char.id)}
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90 ${
                      char.collected 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-black/40 backdrop-blur-md text-white/50 border border-white/20 hover:bg-black/60 hover:text-white'
                    }`}
                  >
                    <Check className={`w-4 h-4 ${char.collected ? 'stroke-3' : 'stroke-2'}`} />
                  </button>
                </div>
              </div>
            );
          })}
          
          {filteredCharacters.length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-text-muted">
              <Users className="w-16 h-16 mb-4 text-slate-300" />
              <p className="text-lg font-medium">没有找到符合条件的角色</p>
              <button 
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 text-primary hover:underline font-medium"
              >
                清除筛选
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
