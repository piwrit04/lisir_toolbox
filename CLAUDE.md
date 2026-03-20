# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

**狸Sir工具箱** 是一个游戏角色图鉴管理应用（类 Genshin Impact），提供角色、武器、魔之楔、魔灵等游戏资源的浏览与收集进度追踪功能。

- 前端代码位于 `frontend/` 目录
- 使用 React 19 + TypeScript + Vite 构建
- 部署平台：Google AI Studio

## 常用命令

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 开发模式运行（端口 3000）
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# TypeScript 类型检查
npm run lint

# 清理构建产物
npm run clean
```

## 技术架构

### 核心依赖
- **React 19** + **React Router 7**（SPA 路由）
- **Vite 6**（构建工具）
- **Tailwind CSS 4**（样式，使用 CSS @theme 变量）
- **Zustand 5**（状态管理，支持 localStorage 持久化）
- **Motion**（动画库）
- **Lucide React**（图标库）

### 目录结构
```
frontend/src/
├── App.tsx          # 主应用组件，包含路由配置和整体布局
├── main.tsx         # React DOM 入口
├── index.css        # Tailwind 4 主题变量和自定义样式
├── store.ts         # Zustand store，定义 characters 状态
├── constants.ts     # 角色数据、筛选条件、导航配置
├── config/          # 配置文件
│   └── imageConfig.ts  # 图片资源路径配置
├── assets/images/   # 本地图片资源
│   ├── card/        # 角色卡面图片
│   ├── portrait/    # 角色立绘图片
│   └── skin/        # 皮肤立绘图片
├── components/     # 通用 UI 组件
│   ├── Sidebar.tsx
│   ├── TopHeader.tsx
│   ├── MobileHeader.tsx
│   ├── MobileMenu.tsx
│   ├── PageHeader.tsx
│   └── FilterBar.tsx
└── views/           # 页面级组件
    ├── HomeView.tsx
    └── CharacterView.tsx
```

### 图片资源架构
- **相对路径存储**：`constants.ts` 中 `image` 字段存储相对于图片基础目录的路径
- **运行时拼接**：`config/imageConfig.ts` 提供 `getImageUrl()` 动态拼接完整路径
- **Electron 适配**：通过 `setImageBasePath()` 可设置用户自定义的图片目录
- **目录规范**：
  - `card/` - 角色卡面（抽卡展示用）
  - `portrait/` - 角色全身立绘
  - `skin/` - 皮肤专属立绘

### 路由结构
- `/` 或 `/home` → HomeView（首页）
- `/characters` → CharacterView（角色图鉴）
- `/weapons`、`/magic_wedge`、`/magic_spirit`、`/map` → 占位页面（"开发中"）

### 状态管理（Zustand）
- `characters: Character[]` - 角色列表
- `toggleCharacterCollected(id)` - 切换角色获取状态
- `updateCharacter(id, updates)` - 更新角色信息
- `resetCharacters()` - 重置状态
- 持久化到 localStorage，key 为 `lisir-toolbox-storage`

### 主题色彩（Tailwind CSS 4 @theme）
```
--color-primary: #EE7093（主色，粉红）
--color-element-hydro: #3B82F6（水）
--color-element-anemo: #14B8A6（风）
--color-element-pyro: #F97316（火）
--color-element-lumino: #EAB308（光）
--color-element-electro: #A855F7（雷）
--color-element-umbro: #475569（暗）
```

### 环境变量
- `GEMINI_API_KEY` - Gemini AI API 密钥（AI Studio 自动注入）
- `APP_URL` - 应用 URL（AI Studio 自动注入）

## AI Studio 相关

- HMR（热模块替换）通过 `DISABLE_HMR` 环境变量控制，AI Studio 中禁用以避免编辑时闪烁
- `.env.example` 中说明了 AI Studio 的自动注入机制

## UI 设计规范

### 页面结构
每个页面由以下部分组成（从上到下）：
1. **PageHeader** - 页面标题区域（包含图标、标题、版本/进度信息）
2. **分割线** - 灰色实线（`bg-slate-300`），1px 高度
3. **内容区域** - 页面主要内容

### PageHeader 组件
- 布局：桌面端横向排列（图标+标题 | 右侧信息），移动端纵向堆叠
- 图标与标题：使用 `flex items-center gap-2.5 pt-1` 水平居中对齐
- 标题样式：`text-3xl font-black text-text-main tracking-tight`
- 分割线：位于 PageHeader 底部，使用 `mt-6` 与标题区域分开
- 右侧信息：进度条或版本号，与标题区域同行

### 页面内边距规范
- 外层容器：`px-4 sm:px-6 lg:px-8`
- 页面顶部内边距：`pt-8`
- PageHeader 底部内边距：`pb-4`
- 分割线与下方内容间距：
  - 筛选器 FilterBar：`mt-4`
  - 内容区域（HomeView/CharacterView）：`mt-2`

### 组件嵌套结构
```
页面容器 (View)
├── <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-8 pb-4">
│   └── PageHeader (包含分割线)
├── <div className="shrink-0 px-4 sm:px-6 lg:px-8">
│   └── FilterBar (可选，带 mt-4)
└── <div className="px-4 sm:px-6 lg:px-8 pb-8 mt-4">
    └── 内容网格
```

### 间距系统
- `mt-4` (16px) - 紧凑间距，用于相邻组件间
- `mt-6` (24px) - 标准间距，用于 PageHeader 与下方组件
- `gap-4` / `gap-6` - 网格卡片间距
- `p-5` / `p-6` - 卡片内边距
