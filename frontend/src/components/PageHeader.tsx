import React from 'react';
import { LucideIcon } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';

// PageHeader 变体类型
export type PageHeaderVariant = 'version' | 'progress';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  /** 变体类型：'version' 显示版本信息，'progress' 显示收藏进度 */
  variant: PageHeaderVariant;
  /** 收藏进度 - variant 为 'progress' 时使用 */
  currentProgress?: number;
  /** 收藏进度 - variant 为 'progress' 时使用 */
  maxProgress?: number;
  /** 版本号 - variant 为 'version' 时使用 */
  version?: string;
  /** 是否显示底部分割线，默认 true */
  showDivider?: boolean;
  /** 是否显示返回按钮 */
  showBackButton?: boolean;
  /** 返回按钮点击回调 */
  onBack?: () => void;
}

export function PageHeader({
  title,
  subtitle,
  icon: Icon,
  variant,
  currentProgress = 0,
  maxProgress = 1,
  version,
  showDivider = true,
  showBackButton = false,
  onBack,
}: PageHeaderProps) {
  const progressPercentage = maxProgress > 0 ? (currentProgress / maxProgress) * 100 : 0;

  return (
    <div className="shrink-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 pb-4">
        {/* 左侧：返回按钮 + 图标 + 标题 */}
        <div className="flex items-center gap-3">
          {showBackButton && onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-xl border border-slate-200 hover:border-primary hover:text-primary transition-all text-sm font-medium shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">返回</span>
            </button>
          )}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center text-primary">
                <Icon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight leading-none">
                {title}
              </h1>
            </div>
            {subtitle && (
              <p className="text-sm text-slate-500 mt-2.5">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* 右侧：根据 variant 显示不同内容 */}
        {variant === 'progress' && (
          <div className="flex flex-col gap-2 w-56">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400 leading-none">收集进度</span>
              <div className="text-sm font-bold flex items-center gap-1">
                <span className="text-primary leading-none">{currentProgress}</span>
                <span className="text-primary leading-none">/</span>
                <span className="text-primary leading-none">{maxProgress}</span>
              </div>
            </div>
            <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        )}

        {variant === 'version' && version && (
          <div className="flex flex-col items-end justify-center">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5">
              当前版本
            </span>
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold border border-primary/20 leading-none shadow-sm">
              {version}
            </span>
          </div>
        )}
      </div>

      {/* 底部分割线 */}
      {showDivider && (
        <div className="h-px bg-slate-200/60 mt-2" />
      )}
    </div>
  );
}
