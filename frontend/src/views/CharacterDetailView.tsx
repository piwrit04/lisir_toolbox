import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  User, Calendar, Mic, Sparkles, Lock, BarChart2, Swords, Diamond, Check, Star, Zap,
  MapPin, Shield, Crosshair, Droplet, Wind, Flame, Sun, Moon, Palette
} from 'lucide-react';
import { getCharacterById } from '../data';
import useAppStore from '../store';

const elementIcons: Record<string, any> = {
  Hydro: Droplet,
  Anemo: Wind,
  Pyro: Flame,
  Lumino: Sun,
  Electro: Zap,
  Umbro: Moon,
};

const elementNames: Record<string, string> = {
  Hydro: '水',
  Anemo: '风',
  Pyro: '火',
  Lumino: '光',
  Electro: '雷',
  Umbro: '暗',
};

const charactersWithSkin = ['fushu', 'phoxhunter', 'psyche', 'rebecca', 'truffleandfilbert', 'zhiliu'];

type TabType = 'overview' | 'stats' | 'skills' | 'resonance' | 'profile';

export function CharacterDetailView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [activeImage, setActiveImage] = useState<'stand' | 'skin'>('stand');
  
  const { characters, toggleCharacterCollected, setCharacterResonance } = useAppStore();
  const character = getCharacterById(id || '');
  const storeCharacter = characters.find(c => c.id === id);
  const isAcquired = storeCharacter?.collected || false;
  const unlockedResonance = storeCharacter?.resonance || 0;

  if (!character) {
    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50">
        <div className="h-24 border-b border-slate-200 flex items-center px-8">
          <button onClick={() => navigate('/characters')} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-bold">
            <ChevronLeft className="w-5 h-5" /> 返回图鉴
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center text-slate-500 font-bold text-lg">
          角色不存在
        </div>
      </div>
    );
  }

  const ElementIcon = elementIcons[character.element] || Droplet;
  const elementName = elementNames[character.element] || '未知';
  const portraitImage = activeImage === 'skin' && charactersWithSkin.includes(character.id) ? character.skinImage : (character.standImage || character.image);
  const meleeWeapon = character.meleeWeapon || '未知';
  const rangedWeapon = character.rangedWeapon || '未知';

  const handleResonanceChange = (newResonance: number) => {
    setCharacterResonance(id || '', newResonance);
  };

  return (
    <div className="flex flex-col h-screen bg-[#f8f9fa] overflow-hidden font-sans">
      {/* Header */}
      <header className="h-20 bg-[#f8f9fa] flex items-center justify-between px-6 z-50 shrink-0">
        <button onClick={() => navigate('/characters')} className="p-2 text-primary hover:bg-primary/10 rounded-xl transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex flex-col items-center">
          <h1 className="text-lg font-bold text-primary tracking-wide">
            {character.name} | {character.englishName}
          </h1>
          <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase mt-0.5">
            角色档案
          </span>
        </div>
        
        <div className="w-10" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Left Sidebar */}
        <div className="w-full md:w-[640px] lg:w-[720px] h-full overflow-y-auto hide-scrollbar z-10 bg-[#f8f9fa] shrink-0">
          <div className="p-10 md:p-16 pt-32 md:pt-40 pb-32 flex flex-col gap-8">
            {/* Title & Button */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <img 
                  src={character.birthplaceIcon || '/images/birthplace/none.png'} 
                  alt={character.birthplace}
                  className="w-20 h-20 object-contain shrink-0"
                />
                <h2 className="text-5xl font-black text-slate-900 tracking-tight whitespace-nowrap">{character.name}</h2>
                <img 
                  src={`/images/element/${character.element.toLowerCase()}.png`} 
                  alt={character.attribute}
                  className="w-16 h-16 object-contain shrink-0 ml-1"
                />
                <div className="flex-1" />
                <button 
                  onClick={() => {
                    toggleCharacterCollected(id || '');
                  }}
                  className={`w-32 px-8 py-3.5 rounded-full font-bold text-sm tracking-wider transition-all shadow-sm hover:shadow-md shrink-0 ${
                    isAcquired ? 'bg-primary text-white' : 'bg-white text-slate-400 border border-slate-200 hover:text-primary'
                  }`}
                  title={isAcquired ? "已拥有" : "标记为已拥有"}
                >
                  {isAcquired ? '已拥有' : '未拥有'}
                </button>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-white rounded-4xl p-10 shadow-sm grid grid-cols-3 gap-y-10 gap-x-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-widest uppercase">出生地</span>
                </div>
                <div className="text-slate-900 font-bold text-xl">{character.birthplace}</div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <Shield className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-widest uppercase">势力</span>
                </div>
                <div className="text-slate-900 font-bold text-xl">{character.faction}</div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <Crosshair className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-widest uppercase">擅长武器</span>
                </div>
                <div className="text-slate-900 font-bold text-xl flex items-center gap-2">
                  <span>{meleeWeapon}</span>
                  <span className="text-slate-300">|</span>
                  <span>{rangedWeapon}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <User className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-widest uppercase">性别</span>
                </div>
                <div className="text-slate-900 font-bold text-xl">{character.gender}</div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-widest uppercase">生日</span>
                </div>
                <div className="text-slate-900 font-bold text-xl">{character.birthday}</div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <Mic className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-widest uppercase">声优</span>
                </div>
                <div className="text-slate-900 font-bold text-xl">{character.voiceActor}</div>
              </div>
            </div>

            {/* Resonance Sequence */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase">角色溯源</h3>
              <div className={`flex items-center justify-center ml-2 ${!isAcquired ? 'opacity-50' : ''}`}>
                {[1, 2, 3, 4, 5, 6].map((i) => {
                  const isUnlocked = i <= unlockedResonance;
                  const isNext = i === unlockedResonance + 1;
                  const intronImage = `/images/intron/intron_${i}.webp`;
                  const isLast = i === 6;
                  const isLocked = !isAcquired || (!isUnlocked && !isNext);

                  return (
                    <React.Fragment key={i}>
                      <button 
                        onClick={() => {
                          if (!isAcquired) return;
                          if (i === unlockedResonance + 1) {
                            handleResonanceChange(i);
                          } else if (i <= unlockedResonance) {
                            handleResonanceChange(i - 1);
                          }
                        }}
                        className={`relative z-10 w-12 h-12 flex items-center justify-center transition-all duration-300 rounded-lg ${
                          isLocked ? 'cursor-not-allowed' : 'hover:scale-110 cursor-pointer'
                        } ${
                          isUnlocked 
                            ? 'bg-primary shadow-lg shadow-primary/40' 
                            : isNext && isAcquired 
                              ? 'bg-white border-2 border-primary' 
                              : 'bg-slate-200/50'
                        }`}
                        style={{ transform: 'rotate(45deg)' }}
                      >
                        {isLocked ? (
                          <Lock 
                            className="w-5 h-5 text-slate-400 transition-all duration-300" 
                            style={{ transform: 'rotate(-45deg)' }}
                          />
                        ) : (
                          <img 
                            src={intronImage} 
                            alt={`溯源${i}`} 
                            className={`w-6 h-6 object-contain transition-all duration-300 invert ${
                              isUnlocked 
                                ? '' 
                                : 'opacity-80'
                            }`}
                            style={{ transform: 'rotate(-45deg)' }}
                          />
                        )}
                      </button>
                      {!isLast && (
                        <div className="relative w-8 h-0.5 mx-1 z-0">
                          <div className={`absolute inset-0 transition-all duration-500 ${
                            i < unlockedResonance 
                              ? 'bg-primary' 
                              : 'bg-slate-200'
                          }`} />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Lore Archive */}
            <div className="space-y-5">
              <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase">背景故事</h3>
              <p className="text-slate-600 text-base leading-relaxed">
                {character.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Area - Splash Art */}
        <div className="flex-1 relative overflow-hidden bg-white/50">
          <img 
            src={portraitImage} 
            alt={character.name}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
              character.id === 'phoxhunter' 
                ? (activeImage === 'skin' ? 'object-[center_8%]' : 'object-[center_25%]') 
                : 'object-center'
            }`}
            referrerPolicy="no-referrer"
          />
          
          {/* Gradient Overlays */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-[#f8f9fa] via-[#f8f9fa]/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#f8f9fa] via-[#f8f9fa]/60 to-transparent" />
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-[#f8f9fa] via-[#f8f9fa]/60 to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-[#f8f9fa] via-[#f8f9fa]/60 to-transparent" />
          </div>
          
          {/* Skin Toggle */}
          {charactersWithSkin.includes(character.id) && (
            <div className="absolute bottom-8 right-8 z-20 flex bg-white/90 backdrop-blur-md rounded-full p-1.5 shadow-lg border border-slate-100 gap-1">
              <button 
                onClick={() => setActiveImage('stand')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold tracking-wider transition-all ${
                  activeImage === 'stand' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Palette className="w-4 h-4" />
                {character.id === 'phoxhunter' ? '原画（女）' : '原画'}
              </button>
              <button 
                onClick={() => setActiveImage('skin')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold tracking-wider transition-all ${
                  activeImage === 'skin' ? 'bg-primary text-white shadow-md' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                {character.id === 'phoxhunter' ? '原画（男）' : '皮肤'}
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="h-20 bg-[#f8f9fa] shrink-0 flex items-center justify-around px-6 z-50">
        {[
          { id: 'overview', icon: User, label: '总览' },
          { id: 'stats', icon: BarChart2, label: '属性' },
          { id: 'skills', icon: Sparkles, label: '技能' },
          { id: 'resonance', icon: Swords, label: '溯源' },
          { id: 'profile', icon: Diamond, label: '档案' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-16 h-14 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
                isActive ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
