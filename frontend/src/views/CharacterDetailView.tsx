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

const elementColors: Record<string, string> = {
  Hydro: 'bg-blue-500 shadow-blue-500/40',
  Anemo: 'bg-green-400 shadow-green-400/40',
  Pyro: 'bg-red-500 shadow-red-500/40',
  Lumino: 'bg-amber-400 shadow-amber-400/40',
  Electro: 'bg-purple-500 shadow-purple-500/40',
  Umbro: 'bg-pink-400 shadow-pink-400/40',
};

const elementBorderColors: Record<string, string> = {
  Hydro: 'border-blue-500',
  Anemo: 'border-green-400',
  Pyro: 'border-red-500',
  Lumino: 'border-amber-400',
  Electro: 'border-purple-500',
  Umbro: 'border-pink-500',
};

const charactersWithSkin = ['fushu', 'phoxhunter', 'psyche', 'rebecca', 'truffleandfilbert', 'zhiliu'];

type TabType = 'overview' | 'skills' | 'resonance' | 'profile';

export function CharacterDetailView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [activeImage, setActiveImage] = useState<'stand' | 'skin'>('stand');
  const [selectedLevel, setSelectedLevel] = useState(80);
  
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

  const getLevelStats = (level: number) => {
    const levelStr = level.toString();
    if (character.levelStats && character.levelStats[levelStr]) {
      return character.levelStats[levelStr];
    }
    return null;
  };

  const currentLevelStats = getLevelStats(selectedLevel);
  const levels = character.levelStats ? Object.keys(character.levelStats).map(Number).sort((a, b) => a - b) : [1, 20, 30, 40, 50, 60, 70, 80];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div key="overview" className="flex-1 overflow-y-auto snap-y snap-mandatory animate-fade-in">
            {/* 第一页 - 当前内容 */}
            <div className="flex h-full overflow-hidden relative snap-start snap-always shrink-0">
              {/* Left Sidebar */}
              <div className="w-full md:w-[640px] lg:w-[720px] h-full overflow-hidden z-10 bg-[#f8f9fa] shrink-0">
                <div className="h-full flex flex-col justify-center gap-5 pl-20 md:pl-32 pr-20 md:pr-32">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 opacity-0-init animate-slide-left delay-100">
                    <img 
                      src={character.birthplaceIcon || '/images/birthplace/none.png'} 
                      alt={character.birthplace}
                      className="w-16 h-16 object-contain shrink-0"
                    />
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight whitespace-nowrap">{character.name}</h2>
                    <img 
                      src={`/images/element/${character.element.toLowerCase()}.png`} 
                      alt={character.attribute}
                      className="w-12 h-12 object-contain shrink-0 ml-1 opacity-0-init animate-zoom-in-small delay-300"
                    />
                    <div className="flex-1" />
                    <button 
                      onClick={() => {
                        toggleCharacterCollected(id || '');
                      }}
                      className={`w-32 px-8 py-3.5 rounded-full font-bold text-sm tracking-wider transition-all shadow-sm hover:shadow-md shrink-0 opacity-0-init animate-zoom-in delay-500 ${
                        isAcquired ? 'bg-primary text-white' : 'bg-white text-slate-400 border border-slate-200 hover:text-primary'
                      }`}
                      title={isAcquired ? "已拥有" : "标记为已拥有"}
                    >
                      {isAcquired ? '已拥有' : '未拥有'}
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm grid grid-cols-3 gap-y-4 gap-x-4 opacity-0-init animate-slide-bottom delay-200">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-400">出生地</span>
                    <div className="text-slate-900 font-bold text-lg">{character.birthplace}</div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-400">势力</span>
                    <div className="text-slate-900 font-bold text-lg">{character.faction}</div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-400">擅长武器</span>
                    <div className="text-slate-900 font-bold text-lg flex items-center gap-2">
                      <span>{meleeWeapon}</span>
                      <span className="text-slate-300">|</span>
                      <span>{rangedWeapon}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-400">性别</span>
                    <div className="text-slate-900 font-bold text-lg">{character.gender}</div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-400">生日</span>
                    <div className="text-slate-900 font-bold text-lg">{character.birthday}</div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold tracking-widest uppercase text-slate-400">角色配音</span>
                    <div className="text-slate-900 font-bold text-lg">{character.voiceActor}</div>
                  </div>
                </div>

                <div className="space-y-5 opacity-0-init animate-slide-bottom delay-300">
                  <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase mb-4">角色溯源</h3>
                  <div className={`flex items-center justify-center ml-2 mb-3 ${!isAcquired ? 'opacity-50' : ''}`}>
                    {[1, 2, 3, 4, 5, 6].map((i) => {
                      const isUnlocked = i <= unlockedResonance;
                      const isNext = i === unlockedResonance + 1;
                      const intronImage = `/images/intron/intron_${i}.webp`;
                      const isLast = i === 6;
                      const isLocked = !isAcquired || (!isUnlocked && !isNext);
                      const elementColor = elementColors[character.element] || 'bg-primary shadow-lg shadow-primary/40';
                      const elementBorderColor = elementBorderColors[character.element] || 'border-primary';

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
                                ? `${elementColor} shadow-lg` 
                                : isNext && isAcquired 
                                  ? `bg-white border-2 ${elementBorderColor}` 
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
                                  ? elementColor.split(' ')[0] 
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
                <div className="space-y-5 opacity-0-init animate-slide-bottom delay-400">
                  <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase mb-4">背景故事</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {character.description}
                  </p>
                </div>

                <div className="flex flex-col items-center gap-3 mt-20 opacity-0-init animate-fade-in delay-500">
                  <p className="text-lg text-slate-400">下滑查看更多数据</p>
                  <div className="w-6 h-10 rounded-full border-2 border-slate-300 flex justify-center pt-2 shadow-sm">
                    <div className="w-1.5 h-3 bg-slate-400 rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Area - Splash Art */}
            <div className="flex-1 relative overflow-hidden bg-white/50">
              <img 
                key={activeImage}
                src={portraitImage} 
                alt={character.name}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 animate-float-slow animate-image-fade-in ${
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
                <div className="absolute bottom-8 right-8 z-20 flex bg-white/90 backdrop-blur-md rounded-full p-1.5 shadow-lg border border-slate-100 gap-1 opacity-0-init animate-slide-right delay-300">
                  <button 
                    onClick={() => setActiveImage('stand')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold tracking-wider transition-all duration-300 ${
                      activeImage === 'stand' ? 'bg-primary text-white shadow-md scale-105' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Palette className="w-4 h-4" />
                    {character.id === 'phoxhunter' ? '原画（女）' : '原画'}
                  </button>
                  <button 
                    onClick={() => setActiveImage('skin')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold tracking-wider transition-all duration-300 ${
                      activeImage === 'skin' ? 'bg-primary text-white shadow-md scale-105' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    {character.id === 'phoxhunter' ? '原画（男）' : '皮肤'}
                  </button>
                </div>
              )}
            </div>
          </div>

            {/* 第二页 - 共鸣武器与核心属性 */}
            <div className="h-full snap-start snap-always bg-[#f8f9fa] shrink-0 overflow-y-auto flex items-center justify-center">
              <div className="max-w-5xl mx-auto px-10 py-8 w-full space-y-8">
                {/* 等级滑块选择器 */}
                <div className="bg-white rounded-[32px] p-8 shadow-sm">
                  <div className="px-6 relative pt-10">
                    <div className="relative h-4 bg-slate-200 rounded-full">
                      <div
                        className="absolute left-0 top-0 h-full bg-linear-to-r from-primary to-rose-500 rounded-full transition-all duration-300"
                        style={{ width: `${(levels.indexOf(selectedLevel) / (levels.length - 1)) * 100}%` }}
                      />
                      <input
                        type="range"
                        min={0}
                        max={levels.length - 1}
                        step={1}
                        value={levels.indexOf(selectedLevel)}
                        onChange={(e) => {
                          const index = parseInt(e.target.value);
                          setSelectedLevel(levels[index]);
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div
                        className="absolute top-0 pointer-events-none transition-all duration-300"
                        style={{
                          left: `${(levels.indexOf(selectedLevel) / (levels.length - 1)) * 100}%`,
                          transform: 'translateX(-50%)'
                        }}
                      >
                        <div className="relative">
                          <div className="w-6 h-6 bg-primary rounded-full shadow-lg shadow-primary/40 border-4 border-white -mt-1" />
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-lg font-black text-sm shadow-lg whitespace-nowrap">
                            Lv.{selectedLevel}
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-center text-xs text-slate-400 mt-4">滑动滑块查看不同等级数值</p>
                  </div>
                </div>

                {/* 共鸣武器 */}
                {character.resonantWeapon && (
                  <div className="bg-white rounded-[32px] p-8 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase mb-4">共鸣武器</h3>
                    
                    <div className="flex items-center gap-6 flex-wrap">
                      <div className="w-16 h-16 bg-linear-to-br from-slate-100 to-slate-50 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                        {character.resonantWeapon.icon ? (
                          <img src={character.resonantWeapon.icon} alt={character.resonantWeapon.name} className="w-12 h-12 object-contain drop-shadow-lg" />
                        ) : (
                          <div className="w-8 h-8 bg-primary/20 rounded-xl flex items-center justify-center">
                            <Swords className="w-5 h-5 text-primary" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-[200px]">
                        <h4 className="text-xl font-black text-slate-900 mb-1">{character.resonantWeapon.name}</h4>
                        <p className="text-sm text-slate-500 font-bold">
                          {character.resonantWeapon.type}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-6 flex-wrap">
                        <div className="text-center">
                          <div className="text-xs font-bold tracking-widest uppercase text-slate-400">{character.resonantWeapon.levelStats[selectedLevel]?.attributeAttackType || character.resonantWeapon.levelStats['80']?.attributeAttackType || '基础'}攻击</div>
                          <div className="text-lg font-black text-slate-900 mt-1">
                            {character.resonantWeapon.levelStats[selectedLevel]?.attributeAttack || character.resonantWeapon.levelStats['80']?.attributeAttack || '361'}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold tracking-widest uppercase text-slate-400">暴击率</div>
                          <div className="text-lg font-black text-slate-900 mt-1">
                            {character.resonantWeapon.levelStats[selectedLevel]?.critRate || character.resonantWeapon.levelStats['80']?.critRate || '12.0%'}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold tracking-widest uppercase text-slate-400">暴击伤害</div>
                          <div className="text-lg font-black text-slate-900 mt-1">
                            {character.resonantWeapon.levelStats[selectedLevel]?.critDamage || character.resonantWeapon.levelStats['80']?.critDamage || '150.0%'}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold tracking-widest uppercase text-slate-400">攻速</div>
                          <div className="text-lg font-black text-slate-900 mt-1">
                            {character.resonantWeapon.levelStats[selectedLevel]?.attackSpeed || character.resonantWeapon.levelStats['80']?.attackSpeed || '1'}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-bold tracking-widest uppercase text-slate-400">触发概率</div>
                          <div className="text-lg font-black text-slate-900 mt-1">
                            {character.resonantWeapon.levelStats[selectedLevel]?.triggerProb || character.resonantWeapon.levelStats['80']?.triggerProb || '50%'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 核心属性 */}
                <div className="bg-white rounded-[32px] p-8 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase mb-4">核心属性</h3>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[
                      {
                        label: selectedLevel === 1 ? '初始能力' : '新能力',
                        value: currentLevelStats?.initialAbility || character.initialAbility || '/',
                        key: 'initialAbility',
                        icon: Star
                      },
                      { label: '生命值', value: currentLevelStats?.health || character.health || '1255', key: 'health' },
                      { label: `${elementNames[character.element] || character.element}属性攻击`, value: currentLevelStats?.elementAttack || character.elementAttack || '251', key: 'elementAttack', highlight: true },
                      { label: '护盾', value: currentLevelStats?.shield || character.shield || '1255', key: 'shield' },
                      { label: '防御', value: currentLevelStats?.defense || character.defense || '300', key: 'defense' },
                      { label: '最大神智', value: currentLevelStats?.maxSanity || character.maxSanity || '150', key: 'maxSanity' },
                      { label: '技能威力', value: currentLevelStats?.skillPower || character.skillPower || '100%', key: 'skillPower' },
                      { label: '技能范围', value: currentLevelStats?.skillRange || character.skillRange || '100%', key: 'skillRange' },
                      { label: '技能耐久', value: currentLevelStats?.skillEndurance || character.skillEndurance || '100%', key: 'skillEndurance' },
                      { label: '技能效率', value: currentLevelStats?.skillEfficiency || character.skillEfficiency || '100%', key: 'skillEfficiency' },
                      { label: '昂扬', value: currentLevelStats?.morale || character.morale || '0%', key: 'morale' },
                      { label: '背水', value: currentLevelStats?.resolve || character.resolve || '0%', key: 'resolve' },
                    ].map((stat, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 rounded-2xl p-4 transition-all hover:shadow-md hover:scale-105 hover:bg-white cursor-default"
                      >
                        <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-1">
                          {stat.label}
                        </div>
                        <div className={`text-lg font-black text-slate-900 ${
                          stat.highlight ? 'text-primary' : ''
                        }`}>
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'skills':
        return (
          <div key="skills" className="flex-1 overflow-y-auto bg-[#f8f9fa] opacity-0-init animate-slide-right">
            <div className="max-w-6xl mx-auto px-6 py-10">
              <div className="text-center py-20">
                <Sparkles className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-500">技能页面开发中...</h3>
                <p className="text-slate-400 mt-2">敬请期待</p>
              </div>
            </div>
          </div>
        );
      
      case 'resonance':
        return (
          <div key="resonance" className="flex-1 overflow-y-auto bg-[#f8f9fa] opacity-0-init animate-slide-right">
            <div className="max-w-6xl mx-auto px-6 py-10">
              <div className="text-center py-20">
                <Swords className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-500">溯源页面开发中...</h3>
                <p className="text-slate-400 mt-2">敬请期待</p>
              </div>
            </div>
          </div>
        );
      
      case 'profile':
        return (
          <div key="profile" className="flex-1 overflow-y-auto bg-[#f8f9fa] opacity-0-init animate-slide-right">
            <div className="max-w-6xl mx-auto px-6 py-10">
              <div className="text-center py-20">
                <Diamond className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-500">档案页面开发中...</h3>
                <p className="text-slate-400 mt-2">敬请期待</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#f8f9fa] overflow-hidden font-sans animate-fade-in">
      <header className="h-20 bg-[#f8f9fa] flex items-center justify-between px-6 z-50 shrink-0 animate-slide-top">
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
      {renderTabContent()}

      {/* Bottom Navigation */}
      <nav className="h-20 bg-[#f8f9fa] shrink-0 flex items-center justify-around px-6 z-50 opacity-0-init animate-slide-bottom delay-100">
        {[
          { id: 'overview', icon: User, label: '总览' },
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
              className={`w-16 h-14 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105' 
                  : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100 hover:scale-105 active:scale-95'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
              <span className="text-[10px] font-bold">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
