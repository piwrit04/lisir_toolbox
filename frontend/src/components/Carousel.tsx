import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCarousel } from '../hooks/useCarousel';
import { getImageUrl } from '../config/imageConfig';

interface Slide {
  id: string;
  title: string;
  description: string;
  image: string;
  startDate?: string;
  endDate?: string;
  type?: string;
}

interface CarouselProps {
  className?: string;
  slides: Slide[];
  autoPlayInterval?: number;
  enableAutoPlay?: boolean;
  aspectRatio?: string;
}

// 格式化日期
function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

// 获取类型标签样式
function getEventTypeStyle(type: string) {
  switch (type) {
    case 'banner':
      return 'bg-rose-500/90 text-white';
    case 'new_character':
      return 'bg-amber-500/90 text-white';
    case 'update':
      return 'bg-blue-500/90 text-white';
    default:
      return 'bg-emerald-500/90 text-white';
  }
}

// 获取类型标签文字
function getEventTypeLabel(type: string) {
  switch (type) {
    case 'banner':
      return '限定';
    case 'new_character':
      return '新角色';
    case 'update':
      return '版本更新';
    default:
      return '活动';
  }
}

export function Carousel({
  className = '',
  slides,
  autoPlayInterval = 5000,
  enableAutoPlay = true,
  aspectRatio = '56.25%',
}: CarouselProps) {
  const {
    currentSlide,
    nextSlide,
    prevSlide,
    goToSlide,
    pause,
    resume,
  } = useCarousel({
    totalSlides: slides.length,
    autoPlayInterval,
    enableAutoPlay,
  });

  const currentItem = slides[currentSlide];

  // 支持 h-full 类名，使轮播填充父容器高度
  const useHeightFull = className.includes('h-full');

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl shadow-xl group ${className}`}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      {/* Aspect Ratio Container */}
      <div
        className={`relative w-full ${useHeightFull ? 'h-full' : ''}`}
        style={useHeightFull ? {} : { paddingTop: aspectRatio }}
      >
        <div className="absolute inset-0 bg-linear-to-br from-slate-900 to-slate-800">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={getImageUrl(currentItem.image)}
                  alt={currentItem.title}
                  className="w-full h-full"
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'center',
                    minWidth: '100%',
                    minHeight: '100%',
                    width: '100%',
                    height: '100%',
                  }}
                  loading="eager"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/60 to-transparent" />
                <div className="absolute inset-0 bg-linear-to-r from-slate-900/80 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                {/* Type Badge */}
                {currentItem.type && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-2"
                  >
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${getEventTypeStyle(currentItem.type)}`}>
                      {getEventTypeLabel(currentItem.type)}
                    </span>
                  </motion.div>
                )}

                {/* Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg sm:text-xl lg:text-2xl font-black text-white mb-1 leading-tight"
                >
                  {currentItem.title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xs sm:text-sm text-slate-300 mb-2 line-clamp-2 max-w-xl"
                >
                  {currentItem.description}
                </motion.p>

                {/* Date */}
                {currentItem.startDate && currentItem.endDate && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-1.5 text-xs text-slate-400"
                  >
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(currentItem.startDate)} - {formatDate(currentItem.endDate)}</span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group z-10 opacity-0 group-hover:opacity-100"
            aria-label="上一张"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group z-10 opacity-0 group-hover:opacity-100"
            aria-label="下一张"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-4 bg-white'
                    : 'w-1 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`切换到第 ${index + 1} 张`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 窄屏轮播（适合 3 列布局，使用 16:9 比例填充容器高度）
export function CarouselNarrow({
  className = '',
  slides,
  autoPlayInterval = 5000,
  enableAutoPlay = true,
}: Omit<CarouselProps, 'aspectRatio'>) {
  const {
    currentSlide,
    nextSlide,
    prevSlide,
    goToSlide,
    pause,
    resume,
  } = useCarousel({
    totalSlides: slides.length,
    autoPlayInterval,
    enableAutoPlay,
  });

  const currentItem = slides[currentSlide];

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-2xl shadow-xl group ${className}`}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div className="absolute inset-0 bg-linear-to-br from-slate-900 to-slate-800">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={getImageUrl(currentItem.image)}
                alt={currentItem.title}
                className="w-full h-full"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center',
                  minWidth: '100%',
                  minHeight: '100%',
                  width: '100%',
                  height: '100%',
                }}
                loading="eager"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/60 to-transparent" />
              <div className="absolute inset-0 bg-linear-to-r from-slate-900/80 via-transparent to-transparent" />
            </div>

          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows - 适配窄屏尺寸 */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group z-10 opacity-0 group-hover:opacity-100"
          aria-label="上一张"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group z-10 opacity-0 group-hover:opacity-100"
          aria-label="下一张"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:scale-110 transition-transform" />
        </button>

        {/* 角色/皮肤名称 */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <span className="text-lg sm:text-xl font-black text-white drop-shadow-lg">
            {currentItem.title}
          </span>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-4 bg-white'
                  : 'w-1 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`切换到第 ${index + 1} 张`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}