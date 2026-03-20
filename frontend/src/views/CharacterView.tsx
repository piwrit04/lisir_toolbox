import React, { useState } from 'react';
import { Users, Check, Droplet, Wind, Flame, Sun, Zap, Moon } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { filters } from '../constants';
import useAppStore from '../store';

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

  const toggleObtained = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCharacterCollected(id);
  };

  const filteredCharacters = characters.filter(c => {
    const matchesFilter = activeFilter === 'all' || c.element === activeFilter;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.nameEn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-8">
        <PageHeader
          title="角色图鉴"
          icon={Users}
          variant="progress"
          currentProgress={characters.filter(c => c.collected).length}
          maxProgress={characters.length}
        />

        <div className="mt-4" />

        <FilterBar
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="搜索角色名字..."
        />
      </div>

      <div className="px-4 sm:px-6 lg:px-8 pb-8 mt-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {filteredCharacters.map((char) => {
            const ElementIcon = elementIcons[char.element] || Droplet;
            return (
              <div key={char.id} className={`bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex flex-col group cursor-pointer hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.1)] transition-all duration-300 ${!char.collected ? 'opacity-60 hover:opacity-100 grayscale-[0.3]' : ''}`}>
                <div className={`relative rounded-xl overflow-hidden ${char.element} aspect-4/5 mb-3`}>
                  <img 
                    src={char.image} 
                    alt={char.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute top-2 right-2 flex items-center bg-black/40 backdrop-blur-md rounded-full p-0.5 shadow-sm border border-white/20 z-10">
                    <div className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
                      <ElementIcon className={`w-3.5 h-3.5 ${char.element}`} />
                    </div>
                    <div className="px-2 text-[10px] font-bold text-white tracking-wide leading-none">
                      {char.rarity}
                    </div>
                  </div>

                  <button 
                    onClick={(e) => toggleObtained(e, char.id)}
                    className={`absolute bottom-2 right-2 px-2 py-1 rounded-md text-[10px] font-bold shadow-sm flex items-center gap-1 transition-all z-10 active:scale-95 cursor-pointer ${
                      char.collected 
                        ? 'bg-emerald-500/90 hover:bg-emerald-600/90 backdrop-blur-md text-white' 
                        : 'bg-slate-800/80 hover:bg-slate-900/80 backdrop-blur-md text-white'
                    }`}
                  >
                    {char.collected ? (
                      <><Check className="w-3 h-3" /> <span className="leading-none">已拥有</span></>
                    ) : (
                      <span className="leading-none">未获取</span>
                    )}
                  </button>
                </div>
                <div className="text-center mt-auto">
                  <h3 className="font-bold text-text-main text-base group-hover:text-primary transition-colors">{char.name}</h3>
                  <p className="text-xs text-text-light font font-medium mt-0.5 truncate px-1">{char.nameEn}</p>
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
