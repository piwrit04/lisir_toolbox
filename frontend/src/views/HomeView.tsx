import React, { useState, useEffect } from 'react';
import { Home, Users, Sword, Map, ArrowRight, Sparkles, Activity, Package, Ghost, Clock, ChevronRight, Zap, Rocket, Timer, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { Carousel, CarouselNarrow } from '../components/Carousel';
import { QuickCard } from '../components/QuickCard';

// 轮播图数据 - 使用本地 intron 图片
const bannerSlides = [
  {
    id: '1',
    title: '「水」之神明现已登场',
    description: '全新水元素角色那维莱特带来前所未有的输出体验',
    image: 'intron/hydro_1.png',
    startDate: '2024-03-20',
    endDate: '2024-04-10',
    type: 'banner',
  },
  {
    id: '2',
    title: '「光」之公主即将UP',
    description: '限定角色荧闪耀登场，探索光元素的力量',
    image: 'intron/lumino_1.png',
    startDate: '2024-04-01',
    endDate: '2024-04-20',
    type: 'banner',
  },
  {
    id: '3',
    title: '4.6 版本更新公告',
    description: '全新区域开放，更多角色与活动等待探索',
    image: 'intron/anemo_1.png',
    startDate: '2024-03-15',
    endDate: '2024-04-15',
    type: 'update',
  },
];

// 窄屏轮播数据 - 使用本地 portrait 图片
const characterSlides = [
  {
    id: 'c1',
    title: '芙宁娜',
    description: '水元素 · 法器',
    image: 'portrait/fina.png',
    type: 'new_character',
  },
  {
    id: 'c2',
    title: '枫原万叶',
    description: '风元素 · 单手剑',
    image: 'portrait/yuming.png',
    type: 'new_character',
  },
  {
    id: 'c3',
    title: '莉莉丝',
    description: '雷元素 · 法器',
    image: 'portrait/lisbell.png',
    type: 'new_character',
  },
];

export function HomeView() {
  return (
    <div className="flex-1 overflow-y-auto hide-scrollbar w-full max-w-[1600px] mx-auto flex flex-col animate-in fade-in duration-500">
      {/* PageHeader 区域 */}
      <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-8">
        <PageHeader 
          title="首页" 
          subtitle="欢迎回来，狩月人"
          icon={Home} 
          variant="version" 
          version="v1.0.0 Beta" 
        />
      </div>

      {/* 页面主体内容 */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 pb-8 mt-4">
        {/* Carousel Section - 并排显示两个轮播图（位于最上方） */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 mb-6">
          <div className="xl:col-span-2">
            <Carousel slides={bannerSlides} />
          </div>
          <div className="h-full">
            <CarouselNarrow slides={characterSlides} className="h-full" />
          </div>
          <div className="flex flex-col gap-2 h-full">
            <div className="flex items-center gap-2 pl-1">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">版本信息</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer flex flex-col justify-center flex-1">
              <p className="text-xs text-text-muted mb-1">当前版本</p>
              <p className="text-xl font-bold text-primary">v1.2 下半</p>
              <div className="my-3 border-t border-slate-100" />
              <p className="text-xs text-text-muted mb-1">版本更新时间</p>
              <p className="text-xl font-bold text-primary">倒计时 15 天 <span className="text-sm text-text-muted font-normal">(2026-04-05)</span></p>
            </div>
            <div className="flex items-center gap-2 pl-1 mt-2">
              <Rocket className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">新版本预告</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer flex flex-col justify-center flex-1">
              <p className="text-xs text-text-muted mb-1">下个版本</p>
              <p className="text-xl font-bold text-primary">v1.3「星海奇航」</p>
              <div className="my-3 border-t border-slate-100" />
              <p className="text-xs text-text-muted mb-1">前瞻直播时间</p>
              <p className="text-xl font-bold text-primary">倒计时 7 天 <span className="text-sm text-text-muted font-normal">(2026-03-28)</span></p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Timer className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">副本刷新倒计时</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
              <DungeonCountdownList />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Ghost className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">魔灵刷新倒计时</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
              <MagicSpiritRefresh />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">商店刷新倒计时</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
              <ShopRefresh />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">皮肤下架倒计时</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
              <SkinRefresh />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-6">
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              快捷功能
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <QuickCard 
                title="角色图鉴" 
                desc="查看并管理您的角色收集进度" 
                icon={Users} 
                color="bg-blue-50 text-blue-500" 
                to="/characters"
              />
              <QuickCard 
                title="武器图鉴" 
                desc="全武器属性与突破材料一览" 
                icon={Sword} 
                color="bg-purple-50 text-purple-500" 
                to="/weapons"
              />
              <QuickCard 
                title="魔之楔" 
                desc="管理您的魔之楔收集状态" 
                icon={Package} 
                color="bg-amber-50 text-amber-500" 
                to="/magic_wedge"
              />
              <QuickCard 
                title="魔灵" 
                desc="查看魔灵属性与搭配推荐" 
                icon={Ghost} 
                color="bg-indigo-50 text-indigo-500" 
                to="/magic_spirit"
              />
              <QuickCard 
                title="提瓦特大地图" 
                desc="资源点位、神瞳位置全收集" 
                icon={Map} 
                color="bg-emerald-50 text-emerald-500" 
                to="/map"
              />
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                数据总览
              </h3>
              <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-muted font-medium">角色收集率</span>
                  <span className="font-bold text-text-main">24% (5/21)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '24%' }} />
                </div>
                
                <div className="flex items-center justify-between pt-2">
                  <span className="text-text-muted font-medium">武器收集率</span>
                  <span className="font-bold text-text-main">12% (10/85)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '12%' }} />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-text-muted font-medium">地图探索度</span>
                  <span className="font-bold text-text-main">85%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                最近更新
              </h3>
              <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
                <div className="space-y-4">
                  <UpdateItem date="今天" title="新增「光」与「暗」属性角色数据" />
                  <UpdateItem date="昨天" title="优化了移动端的侧边栏交互体验" />
                  <UpdateItem date="3天前" title="提瓦特大地图新增 4.6 版本资源点位" />
                  <UpdateItem date="1周前" title="狸Sir工具箱 v1.0.0 Beta 正式上线！" />
                </div>
                <button className="w-full mt-5 py-2 text-sm font-bold text-primary bg-primary/5 hover:bg-primary/10 rounded-xl transition-colors flex items-center justify-center gap-1">
                  查看全部更新 <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-primary to-rose-400 rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden shadow-lg shadow-primary/20 flex items-center justify-between gap-4">
          <div className="relative z-10">
            <h2 className="text-xl sm:text-2xl font-black">欢迎回来，狩月人</h2>
            <p className="text-white/80 text-sm mt-1">
              管理角色图鉴、查询武器属性、探索大地图
            </p>
          </div>
          <Link
            to="/characters"
            className="relative z-10 shrink-0 px-5 py-2.5 bg-white text-primary font-bold rounded-xl shadow-sm hover:shadow-md hover:scale-105 transition-all active:scale-95 flex items-center gap-2"
          >
            开始探索 <ArrowRight className="w-4 h-4" />
          </Link>
          <Sparkles className="absolute right-4 top-4 w-24 h-24 text-white/10 rotate-12" />
        </div>
      </div>
    </div>
  );
}

function DungeonCountdownList() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const getNextMonday = () => {
      const now = new Date();
      const dayOfWeek = now.getDay();
      const daysUntilMonday = dayOfWeek === 0 ? 1 : 8 - dayOfWeek;
      const nextMonday = new Date(now);
      nextMonday.setDate(now.getDate() + daysUntilMonday);
      nextMonday.setHours(4, 0, 0, 0);
      return nextMonday;
    };

    const calculateTimeLeft = () => {
      const now = new Date();
      const target = getNextMonday();
      const diff = target.getTime() - now.getTime();

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const getNextMondayDate = () => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysUntilMonday = dayOfWeek === 0 ? 1 : 8 - dayOfWeek;
    const nextMonday = new Date(now);
    nextMonday.setDate(now.getDate() + daysUntilMonday);
    return `${nextMonday.getMonth() + 1}月${nextMonday.getDate()}日`;
  };

  const dungeons = [
    { name: '竞逐' },
    { name: '迷津' },
    { name: '周本' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {dungeons.map((dungeon) => (
        <div key={dungeon.name} className="flex items-center justify-between">
          <span className="font-bold text-text-main leading-none">{dungeon.name}</span>
          <div className="flex items-center gap-1 text-sm">
            <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
              {timeLeft.days}天
            </span>
            <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-text-muted">:</span>
            <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-text-muted">:</span>
            <span className="bg-primary/10 px-2 py-1 rounded-lg font-bold text-primary min-w-[32px] text-center">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function MagicSpiritRefresh() {
  const [currentRefresh, setCurrentRefresh] = useState<Date | null>(null);
  const [nextRefresh, setNextRefresh] = useState<Date | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const baseDate = new Date(2026, 2, 21, 4, 0, 0, 0);
    const msPerCycle = 3 * 24 * 60 * 60 * 1000;

    const getRefreshTimes = (now: Date) => {
      const diffMs = now.getTime() - baseDate.getTime();
      const cycleCount = Math.floor(diffMs / msPerCycle);
      
      const current = new Date(baseDate.getTime() + cycleCount * msPerCycle);
      const next = new Date(current.getTime() + msPerCycle);
      
      return { current, next };
    };

    const updateCountdown = () => {
      const now = new Date();
      const { current, next } = getRefreshTimes(now);
      
      setCurrentRefresh(current);
      setNextRefresh(next);
      
      const diff = next.getTime() - now.getTime();

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return `${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="font-bold text-text-main">当前刷新周期</span>
        <span className="bg-slate-100 px-3 py-1 rounded-lg font-bold text-text-main text-sm">
          {formatDate(currentRefresh)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-bold text-text-main">预计刷新时间</span>
        <span className="bg-primary/10 px-3 py-1 rounded-lg font-bold text-primary text-sm">
          {formatDate(nextRefresh)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-bold text-text-main">刷新倒计时</span>
        <div className="flex items-center gap-1 text-sm">
          <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
            {timeLeft.days}天
          </span>
          <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
            {String(timeLeft.hours).padStart(2, '0')}
          </span>
          <span className="text-text-muted">:</span>
          <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
            {String(timeLeft.minutes).padStart(2, '0')}
          </span>
          <span className="text-text-muted">:</span>
          <span className="bg-primary/10 px-2 py-1 rounded-lg font-bold text-primary min-w-[32px] text-center">
            {String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}

function ShopRefresh() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const shops = [
    { name: '竞逐商店' },
    { name: '迷津商店' },
    { name: '钓鱼商店' },
  ];

  useEffect(() => {
    const baseDate = new Date(2026, 2, 16, 4, 0, 0, 0);
    const msPerCycle = 28 * 24 * 60 * 60 * 1000;

    const updateCountdown = () => {
      const now = new Date();
      const diffMs = now.getTime() - baseDate.getTime();
      const cycleCount = Math.floor(diffMs / msPerCycle);
      
      const nextRefresh = new Date(baseDate.getTime() + (cycleCount + 1) * msPerCycle);
      const diff = nextRefresh.getTime() - now.getTime();

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {shops.map((shop) => (
        <div key={shop.name} className="flex items-center justify-between">
          <span className="font-bold text-text-main leading-none">{shop.name}</span>
          <div className="flex items-center gap-1 text-sm">
            <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
              {timeLeft.days}天
            </span>
            <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-text-muted">:</span>
            <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-text-muted">:</span>
            <span className="bg-primary/10 px-2 py-1 rounded-lg font-bold text-primary min-w-[32px] text-center">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkinRefresh() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const skins = [
    { name: '万华皮肤下架' },
    { name: '版本皮肤折扣' },
    { name: '下个万华皮肤', extra: '苏乙' },
  ];

  useEffect(() => {
    const baseDate = new Date(2026, 1, 10, 16, 0, 0, 0);
    const msPerCycle = 55 * 24 * 60 * 60 * 1000;

    const updateCountdown = () => {
      const now = new Date();
      const diffMs = now.getTime() - baseDate.getTime();
      const cycleCount = Math.floor(diffMs / msPerCycle);
      
      const nextRefresh = new Date(baseDate.getTime() + (cycleCount + 1) * msPerCycle);
      const diff = nextRefresh.getTime() - now.getTime();

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {skins.map((skin) => (
        <div key={skin.name} className="flex items-center justify-between">
          <span className="font-bold text-text-main leading-none">{skin.name}</span>
          {skin.extra ? (
            <span className="bg-primary/10 px-3 py-1 rounded-lg font-bold text-primary text-sm">
              {skin.extra}
            </span>
          ) : (
            <div className="flex items-center gap-1 text-sm">
              <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
                {timeLeft.days}天
              </span>
              <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-text-muted">:</span>
              <span className="bg-slate-100 px-2 py-1 rounded-lg font-bold text-text-main min-w-[32px] text-center">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-text-muted">:</span>
              <span className="bg-primary/10 px-2 py-1 rounded-lg font-bold text-primary min-w-[32px] text-center">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function UpdateItem({ date, title }: { date: string, title: string }) {
  return (
    <div className="flex gap-3 items-start">
      <div className="shrink-0 w-12 text-xs font-bold text-text-muted pt-0.5">{date}</div>
      <div className="flex-1 text-sm text-text-main leading-relaxed">{title}</div>
    </div>
  );
}
