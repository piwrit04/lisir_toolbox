import React from 'react';
import { Home, Users, Sword, Map, ArrowRight, Sparkles, Activity, Package, Ghost, Clock, ChevronRight, Zap, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { Carousel, CarouselNarrow } from '../components/Carousel';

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
            {/* 版本信息卡片 */}
            <div className="flex items-center gap-2 pl-1">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">版本信息</h3>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer flex flex-col justify-center">
              <p className="text-xs text-text-muted mb-1">当前版本</p>
              <p className="text-xl font-bold text-primary">v1.2 下半</p>
              <div className="my-3 border-t border-slate-100" />
              <p className="text-xs text-text-muted mb-1">版本更新时间</p>
              <p className="text-xl font-bold text-primary">倒计时 15 天 <span className="text-sm text-text-muted font-normal">(2026-04-05)</span></p>
            </div>
            {/* 新版本预告卡片 */}
            <div className="flex items-center gap-2 pl-1 mt-2">
              <Rocket className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-text-main">新版本预告</h3>
            </div>
            <div className="bg-linear-to-br from-primary/5 to-rose-50 rounded-2xl p-5 border border-primary/20 shadow-sm hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer flex flex-col justify-center">
              <p className="text-base font-bold text-text-main mb-1">v1.3「星海奇航」</p>
              <p className="text-sm text-text-muted leading-relaxed">全新海域地图开放，新角色「星萤」即将登场</p>
            </div>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="bg-linear-to-br from-primary to-rose-400 rounded-3xl p-6 sm:p-8 text-white mb-8 relative overflow-hidden shadow-lg shadow-primary/20">
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-black mb-3">欢迎来到 狸Sir工具箱</h2>
            <p className="text-white/90 max-w-lg leading-relaxed text-sm sm:text-base">
              这里是您的专属游戏冒险助手。管理角色图鉴、查询武器属性、探索大地图，一切尽在掌握。
            </p>
            <Link
              to="/characters"
              className="mt-6 px-6 py-2.5 bg-white text-primary font-bold rounded-xl shadow-sm hover:shadow-md hover:scale-105 transition-all active:scale-95 flex items-center gap-2"
            >
              开始探索 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <Sparkles className="absolute right-4 top-4 w-32 h-32 text-white/10 rotate-12" />
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Quick Access */}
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

          {/* Right Column: Recent Updates & Stats */}
          <div className="space-y-8">
            {/* Overview Stats */}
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

            {/* Recent Updates */}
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
      </div>
    </div>
  );
}

function QuickCard({ title, desc, icon: Icon, color, to }: any) {
  return (
    <Link 
      to={to}
      className="flex flex-col text-left p-5 rounded-2xl bg-white border border-slate-200/60 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all group"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="text-text-main font-bold text-lg mb-1 group-hover:text-primary transition-colors">{title}</h4>
      <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
      <div className="mt-4 flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 duration-300">
        立即前往 <ArrowRight className="w-4 h-4 ml-1" />
      </div>
    </Link>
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
