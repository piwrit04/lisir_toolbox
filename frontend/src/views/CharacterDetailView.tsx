import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Droplet, Wind, Flame, Sun, Zap, Moon, MapPin, Users, Sparkles, Calendar, Mic, Star, ChevronDown, ChevronUp, Award } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { getCharacterById } from '../data';

const elementIcons: Record<string, any> = {
  Hydro: Droplet,
  Anemo: Wind,
  Pyro: Flame,
  Lumino: Sun,
  Electro: Zap,
  Umbro: Moon,
};

const elementColors: Record<string, string> = {
  Hydro: 'from-blue-400 to-blue-600',
  Anemo: 'from-teal-400 to-teal-600',
  Pyro: 'from-orange-400 to-orange-600',
  Lumino: 'from-yellow-400 to-yellow-600',
  Electro: 'from-purple-400 to-purple-600',
  Umbro: 'from-slate-500 to-slate-700',
};

const elementTextColors: Record<string, string> = {
  Hydro: 'text-element-hydro',
  Anemo: 'text-element-anemo',
  Pyro: 'text-element-pyro',
  Lumino: 'text-element-lumino',
  Electro: 'text-element-electro',
  Umbro: 'text-element-umbro',
};

const elementNames: Record<string, string> = {
  Hydro: '水',
  Anemo: '风',
  Pyro: '火',
  Lumino: '光',
  Electro: '雷',
  Umbro: '暗',
};

export function CharacterDetailView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [expandedStory, setExpandedStory] = useState(true);

  const character = getCharacterById(id || '');

  if (!character) {
    return (
      <div className="flex-1 overflow-y-auto hide-scrollbar w-full max-w-[1600px] mx-auto flex flex-col">
        <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-8 pb-4">
          <PageHeader
            title="角色详情"
            icon={Users}
            variant="version"
            showBackButton
            onBack={() => navigate('/characters')}
          />
        </div>
        <div className="flex-1 flex items-center justify-center text-text-muted px-4">
          <div className="text-center">
            <Users className="w-16 h-16 mb-4 text-slate-300 mx-auto" />
            <p className="text-lg font-medium">角色不存在</p>
          </div>
        </div>
      </div>
    );
  }

  const ElementIcon = elementIcons[character.element] || Droplet;
  const elementGradient = elementColors[character.element] || 'from-slate-400 to-slate-600';
  const elementTextColor = elementTextColors[character.element] || 'text-slate-500';
  const elementName = elementNames[character.element] || '未知';

  // 使用角色数据中的 image 字段（已包含完整路径）
  const portraitImage = character.image;
  const cardImage = character.image;

  // 获取武器信息
  const weapon = character.meleeWeapon || character.rangedWeapon || '未知';

  return (
    <div className="flex-1 overflow-y-auto hide-scrollbar w-full max-w-[1600px] mx-auto flex flex-col">
      {/* PageHeader 区域 */}
      <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-8">
        <PageHeader
          title={character.name}
          icon={Users}
          variant="version"
          showBackButton
          onBack={() => navigate('/characters')}
        />
      </div>

      {/* 主要内容 */}
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧：角色信息 */}
          <div className="space-y-6">
            {/* 标签切换 */}
            <div className="flex gap-2">
              <button className="px-5 py-2 bg-slate-800 text-white rounded-xl text-sm font-bold">
                角色立绘
              </button>
              <button className="px-5 py-2 bg-white text-text-muted rounded-xl text-sm font-bold border border-slate-200 hover:border-slate-300 transition-colors">
                皮肤立绘
              </button>
            </div>

            {/* 角色大名和小名 */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-linear-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center border-2 border-amber-300/50">
                <Award className="w-8 h-8 text-amber-600" />
              </div>
              <div className="flex items-center gap-2">
                <h2 className="text-3xl font-black text-text-main">{character.name}</h2>
                <ChevronDown className="w-5 h-5 text-slate-400" />
              </div>
            </div>

            {/* 基础信息标签 */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-rose-500 font-bold text-sm">出生地</span>
                <span className="text-text-main font-medium">{character.birthplace}</span>
              </div>
              <div className="w-px h-4 bg-slate-300"></div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 font-bold text-sm">阵营</span>
                <span className="text-text-main font-medium">{character.faction}</span>
              </div>
              <div className="w-px h-4 bg-slate-300"></div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 font-bold text-sm">擅长武器</span>
                <span className="text-text-main font-medium">{weapon}</span>
              </div>
            </div>

            {/* 详细信息卡片 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-4 border border-slate-200 text-center">
                <div className="text-xs text-rose-500 font-bold mb-1">性别</div>
                <div className="text-text-main font-bold">{character.gender}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-200 text-center">
                <div className="text-xs text-rose-500 font-bold mb-1">生日</div>
                <div className="text-text-main font-bold">{character.birthday}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-200 text-center">
                <div className="text-xs text-rose-500 font-bold mb-1">角色配音</div>
                <div className="text-text-main font-bold">{character.voiceActor}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-200 text-center">
                <div className="text-xs text-rose-500 font-bold mb-1">角色属性</div>
                <div className="flex items-center justify-center gap-1.5">
                  <ElementIcon className={`w-4 h-4 ${elementTextColor}`} />
                  <span className={`font-bold ${elementTextColor}`}>{elementName}</span>
                </div>
              </div>
            </div>

            {/* 背景故事 */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-rose-500 font-bold">背景</span>
                <div className="flex-1 h-px bg-slate-200"></div>
                <button
                  onClick={() => setExpandedStory(!expandedStory)}
                  className="p-1 hover:bg-slate-100 rounded transition-colors"
                >
                  {expandedStory ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>
              </div>

              {expandedStory && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200/60">
                  <p className="text-text-main leading-loose text-sm">
                    {character.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 右侧：角色立绘 */}
          <div className="relative">
            <div className="relative bg-linear-to-b from-transparent to-slate-100/30 rounded-3xl overflow-hidden">
              {/* 元素渐变背景 */}
              <div className={`absolute inset-0 bg-linear-to-br ${elementGradient} opacity-5`} />

              {/* 角色图片 */}
              <div className="relative aspect-3/4 sm:aspect-4/5 overflow-hidden">
                <img
                  src={portraitImage}
                  alt={character.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = cardImage;
                  }}
                />
              </div>

              {/* 滚动提示 */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
                <p className="text-sm font-bold text-slate-500 tracking-widest uppercase mb-2">SCROLL DOWN</p>
                <div className="w-px h-8 bg-slate-300 mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
