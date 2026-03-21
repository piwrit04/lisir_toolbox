# 远程资源下载系统实现计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan.

**目标：** 实现资源分组下载系统，支持首次启动配置向导，允许用户按需下载图片资源，减少安装包体积。

**架构概述：** 利用现有的 `imageConfig.ts` 中的 `setImageBasePath()` 机制，扩展为完整的资源下载管理。Electron 环境下下载到 `userData/resources/` 目录，Web 环境保持相对路径。

**技术栈：** React 19 + TypeScript + Zustand + Electron IPC

---

## 文件结构

```
frontend/src/
├── config/
│   └── imageConfig.ts          # 修改 - 添加 Electron 路径判断
├── store/
│   └── useResourceStore.ts     # 新建 - 资源下载状态管理
├── services/
│   └── resourceDownloader.ts   # 新建 - 资源下载服务
├── components/
│   ├── SetupWizard.tsx         # 新建 - 首次配置向导
│   └── ResourceDownloader.tsx  # 新建 - 下载进度组件
├── views/
│   └── SettingsView.tsx        # 新建 - 设置页面
├── constants/
│   └── resourceConfig.ts       # 新建 - 资源清单配置
└── App.tsx                     # 修改 - 集成向导逻辑
```

---

## 资源分组配置

| 资源组 ID | 内容 | 大小 | 必需 |
|-----------|------|------|------|
| `base` | fonts + element/skill_node/intron/skill/birthplace | ~36 MB | 是 |
| `character` | portrait + card | 144 MB | 否 |
| `skin` | skin | 21 MB | 否 |
| `weapon` | ranged_weapon + melee_weapon | 15 MB | 否 |
| `avatar_weapon` | avatar + resonant_weapon | 4 MB | 否 |

---

## 任务分解

### Task 1: 创建资源清单配置

**Files:**
- Create: `frontend/src/constants/resourceConfig.ts`

```typescript
// 资源包定义
export interface ResourcePackage {
  id: string;
  name: string;           // 显示名称
  description: string;   // 描述
  directories: string[]; // 包含的目录（相对于 resources/images/）
  size: number;           // 大小（字节）
  required: boolean;      // 是否必需
  files?: string[];       // 文件列表（可选，用于校验）
  md5?: string;           // MD5 校验值
}

// 资源包清单
export const resourcePackages: ResourcePackage[] = [
  {
    id: 'base',
    name: '基础资源',
    description: 'UI 字体、元素图标、技能节点、介绍图等基础资源',
    directories: ['fonts', 'element', 'skill_node', 'intron', 'skill', 'birthplace'],
    size: 36 * 1024 * 1024,
    required: true,
  },
  {
    id: 'character',
    name: '角色立绘包',
    description: '角色立绘和卡面图片',
    directories: ['portrait', 'card'],
    size: 144 * 1024 * 1024,
    required: false,
  },
  {
    id: 'skin',
    name: '皮肤包',
    description: '角色皮肤立绘',
    directories: ['skin'],
    size: 21 * 1024 * 1024,
    required: false,
  },
  {
    id: 'weapon',
    name: '武器包',
    description: '远程武器和近战武器图片',
    directories: ['ranged_weapon', 'melee_weapon'],
    size: 15 * 1024 * 1024,
    required: false,
  },
  {
    id: 'avatar_weapon',
    name: '头像与共鸣武器',
    description: '头像和共鸣武器图片',
    directories: ['avatar', 'resonant_weapon'],
    size: 4 * 1024 * 1024,
    required: false,
  },
];

// 远程资源基础 URL（待配置）
export const RESOURCE_BASE_URL = 'https://your-server.com/resources';
```

---

### Task 2: 创建资源状态 Store

**Files:**
- Create: `frontend/src/store/useResourceStore.ts`

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ResourceStatus {
  downloaded: boolean;       // 是否已下载
  version: string;          // 版本号
  lastChecked: string;      // 最后检查时间
}

interface ResourceState {
  // 已下载资源状态
  resourceStatus: Record<string, ResourceStatus>;
  // 下载进度
  downloadProgress: Record<string, number>; // 0-100
  // 下载中标记
  isDownloading: boolean;
  // 向导已完成标记
  wizardCompleted: boolean;

  // Actions
  setResourceStatus: (id: string, status: ResourceStatus) => void;
  setDownloadProgress: (id: string, progress: number) => void;
  setIsDownloading: (downloading: boolean) => void;
  setWizardCompleted: (completed: boolean) => void;
  isResourceReady: (id: string) => boolean;
  isAllRequiredReady: () => boolean;
}

const useResourceStore = create<ResourceState>()(
  persist(
    (set, get) => ({
      resourceStatus: {},
      downloadProgress: {},
      isDownloading: false,
      wizardCompleted: false,

      setResourceStatus: (id, status) => set((state) => ({
        resourceStatus: { ...state.resourceStatus, [id]: status },
      })),

      setDownloadProgress: (id, progress) => set((state) => ({
        downloadProgress: { ...state.downloadProgress, [id]: progress },
      })),

      setIsDownloading: (downloading) => set({ isDownloading: downloading }),

      setWizardCompleted: (completed) => set({ wizardCompleted: completed }),

      isResourceReady: (id) => {
        const status = get().resourceStatus[id];
        return status?.downloaded ?? false;
      },

      isAllRequiredReady: () => {
        const { resourceStatus } = get();
        const required = ['base']; // 基础资源必需
        return required.every(id => resourceStatus[id]?.downloaded);
      },
    }),
    {
      name: 'lisir-resource-storage',
    }
  )
);

export default useResourceStore;
```

---

### Task 3: 创建资源下载服务

**Files:**
- Create: `frontend/src/services/resourceDownloader.ts`

```typescript
import { resourcePackages, RESOURCE_BASE_URL } from '../constants/resourceConfig';
import useResourceStore from '../store/useResourceStore';
import { setImageBasePath } from '../config/imageConfig';

interface DownloadOptions {
  packageId: string;
  onProgress?: (progress: number) => void;
  onComplete?: () => void;
  onError?: (error: Error) => void;
}

// 获取 Electron 用户数据路径（Electron 环境）
async function getUserDataPath(): Promise<string> {
  // @ts-ignore - Electron API
  if (window.electron?.ipcRenderer) {
    // @ts-ignore
    return await window.electron.ipcRenderer.invoke('get-user-data-path');
  }
  return '';
}

// 判断是否为 Electron 环境
function isElectron(): boolean {
  // @ts-ignore
  return !!(window.electron?.ipcRenderer);
}

// 下载单个资源包
export async function downloadResourcePackage(options: DownloadOptions): Promise<void> {
  const { packageId, onProgress, onComplete, onError } = options;
  const pkg = resourcePackages.find(p => p.id === packageId);

  if (!pkg) {
    onError?.(new Error(`Package ${packageId} not found`));
    return;
  }

  const store = useResourceStore.getState();
  store.setIsDownloading(true);

  try {
    // 模拟下载进度（实际实现需要真实下载逻辑）
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      store.setDownloadProgress(packageId, i);
      onProgress?.(i);
    }

    // 更新状态为已下载
    store.setResourceStatus(packageId, {
      downloaded: true,
      version: '1.0.0',
      lastChecked: new Date().toISOString(),
    });

    // 配置图片基础路径
    if (isElectron()) {
      const userDataPath = await getUserDataPath();
      setImageBasePath(`file://${userDataPath}/resources/images`);
    }

    store.setIsDownloading(false);
    onComplete?.();
  } catch (error) {
    store.setIsDownloading(false);
    onError?.(error as Error);
  }
}

// 下载所有选中的资源包
export async function downloadSelectedPackages(
  packageIds: string[],
  onProgress?: (packageId: string, progress: number) => void,
  onPackageComplete?: (packageId: string) => void
): Promise<void> {
  for (const packageId of packageIds) {
    await downloadResourcePackage({
      packageId,
      onProgress: (progress) => onProgress?.(packageId, progress),
      onComplete: () => onPackageComplete?.(packageId),
    });
  }
}

// 检查资源更新
export async function checkForUpdates(): Promise<string[]> {
  // TODO: 实现版本检查逻辑
  return [];
}
```

---

### Task 4: 修改 imageConfig.ts 添加 Electron 路径支持

**Files:**
- Modify: `frontend/src/config/imageConfig.ts`

```typescript
/**
 * 图片资源配置文件
 *
 * 用于管理本地图片资源的基础路径。
 * Electron 桌面应用场景下，用户可通过设置界面自定义图片目录。
 */

// 开发模式下的基础路径（相对于 public 目录）
const DEV_IMAGE_BASE = '/images';

// 当前配置的图片基础路径
let imageBasePath: string = DEV_IMAGE_BASE;

/**
 * 获取当前配置的图片基础路径
 */
export function getImageBasePath(): string {
  return imageBasePath;
}

/**
 * 设置图片基础路径（用于 Electron 等桌面应用）
 * @param basePath 图片资源的基础目录
 */
export function setImageBasePath(basePath: string): void {
  imageBasePath = basePath;
}

/**
 * 初始化图片路径配置
 * 根据环境（Electron/Web）自动选择合适的路径
 */
export async function initializeImagePath(): Promise<void> {
  // @ts-ignore - Electron API
  if (window.electron?.ipcRenderer) {
    // Electron 环境：从用户数据目录读取
    // @ts-ignore - Electron API
    const userDataPath = await window.electron.ipcRenderer.invoke('get-user-data-path');
    if (userDataPath) {
      setImageBasePath(`file://${userDataPath}/resources/images`);
      return;
    }
  }
  // Web/开发环境：使用相对路径
  setImageBasePath(DEV_IMAGE_BASE);
}

/**
 * 拼接完整图片路径
 * @param relativePath 相对于基础目录的路径，如 'card/fushu.png'
 */
export function getImageUrl(relativePath: string): string {
  if (relativePath.startsWith('http') || relativePath.startsWith('data:')) {
    return relativePath;
  }
  return `${imageBasePath}/${relativePath}`;
}

// 原有辅助函数保持不变
export function getCardImageUrl(filename: string): string {
  return getImageUrl(`card/${filename}`);
}

export function getPortraitImageUrl(filename: string): string {
  return getImageUrl(`portrait/${filename}`);
}

export function getSkinImageUrl(filename: string): string {
  return getImageUrl(`skin/${filename}`);
}

export const imageConfig = {
  basePath: imageBasePath,
};
```

---

### Task 5: 创建配置向导组件

**Files:**
- Create: `frontend/src/components/SetupWizard.tsx`

```typescript
import React, { useState } from 'react';
import { Download, Check, X, ChevronRight } from 'lucide-react';
import { resourcePackages, ResourcePackage } from '../constants/resourceConfig';
import useResourceStore from '../store/useResourceStore';
import { downloadSelectedPackages } from '../services/resourceDownloader';

interface SetupWizardProps {
  onComplete: () => void;
  onClose?: () => void;  // 关闭向导的回调
}

export function SetupWizard({ onComplete, onClose }: SetupWizardProps) {
  const [step, setStep] = useState<'select' | 'downloading' | 'complete'>('select');
  const [selectedPackages, setSelectedPackages] = useState<Set<string>>(
    new Set(resourcePackages.filter(p => p.required).map(p => p.id))
  );
  const [downloadStatus, setDownloadStatus] = useState<Record<string, number>>({});

  const togglePackage = (id: string, required: boolean) => {
    if (required) return; // 必需包不可取消
    const newSelected = new Set(selectedPackages);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedPackages(newSelected);
  };

  const formatSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(0)} MB`;
  };

  const handleStartDownload = async () => {
    setStep('downloading');
    const ids = Array.from(selectedPackages);

    await downloadSelectedPackages(
      ids,
      (pkgId, progress) => {
        setDownloadStatus(prev => ({ ...prev, [pkgId]: progress }));
      },
      (pkgId) => {
        setDownloadStatus(prev => ({ ...prev, [pkgId]: 100 }));
      }
    );

    useResourceStore.getState().setWizardCompleted(true);
    setStep('complete');
  };

  const handleSkip = () => {
    // 跳过下载，使用远程图片
    useResourceStore.getState().setWizardCompleted(true);
    onComplete();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-6 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">欢迎使用狸Sir工具箱</h2>
            <p className="text-white/80 mt-1">首次使用请选择需要下载的资源</p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {step === 'select' && (
            <div className="space-y-4">
              {resourcePackages.map(pkg => (
                <div
                  key={pkg.id}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedPackages.has(pkg.id)
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 hover:border-slate-300'
                  } ${pkg.required ? 'bg-slate-50' : ''}`}
                  onClick={() => togglePackage(pkg.id, pkg.required)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedPackages.has(pkg.id)
                          ? 'border-primary bg-primary'
                          : 'border-slate-300'
                      }`}>
                        {selectedPackages.has(pkg.id) && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800">{pkg.name}</h3>
                        <p className="text-sm text-slate-500">{pkg.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-slate-600">
                        {formatSize(pkg.size)}
                      </span>
                      {pkg.required && (
                        <span className="ml-2 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          必需
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 'downloading' && (
            <div className="space-y-4">
              {Array.from(selectedPackages).map(pkgId => {
                const pkg = resourcePackages.find(p => p.id === pkgId)!;
                const progress = downloadStatus[pkgId] ?? 0;
                return (
                  <div key={pkgId} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{pkg.name}</span>
                      <span className="text-slate-500">{progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {step === 'complete' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">配置完成！</h3>
              <p className="text-slate-500">资源已准备就绪，开始使用狸Sir工具箱吧</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between">
          {step === 'select' && (
            <>
              <button
                onClick={handleSkip}
                className="px-6 py-3 text-slate-500 hover:text-slate-700 font-medium"
              >
                跳过（使用远程图片）
              </button>
              <button
                onClick={handleStartDownload}
                className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center gap-2"
              >
                开始下载
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          {step === 'complete' && (
            <button
              onClick={onComplete}
              className="w-full px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors"
            >
              开始使用
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
```

---

### Task 6: 创建设置页面组件

**Files:**
- Create: `frontend/src/views/SettingsView.tsx`

```typescript
import React from 'react';
import { Download, Trash2, Check, RefreshCw } from 'lucide-react';
import { resourcePackages } from '../constants/resourceConfig';
import useResourceStore from '../store/useResourceStore';
import { downloadResourcePackage } from '../services/resourceDownloader';

export function SettingsView() {
  const { resourceStatus, downloadProgress, setDownloadProgress } = useResourceStore();

  const formatSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(0)} MB`;
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('zh-CN');
  };

  const handleDownload = async (pkgId: string) => {
    await downloadResourcePackage({
      packageId: pkgId,
      onProgress: (progress) => setDownloadProgress(pkgId, progress),
    });
  };

  return (
    <div className="shrink-0 px-4 sm:px-6 lg:px-8 pt-8 pb-4">
      <div className="pb-4">
        <h1 className="text-3xl font-black text-text-main tracking-tight">设置</h1>
      </div>
      <div className="h-px bg-slate-300 mb-6" />

      <div className="space-y-6">
        {/* 资源管理 */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">资源管理</h2>
          <div className="space-y-3">
            {resourcePackages.map(pkg => {
              const status = resourceStatus[pkg.id];
              const isDownloaded = status?.downloaded;
              const progress = downloadProgress[pkg.id] ?? 0;

              return (
                <div
                  key={pkg.id}
                  className="p-4 bg-white rounded-2xl border border-slate-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-slate-800">{pkg.name}</h3>
                      <p className="text-sm text-slate-500">{pkg.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-slate-600">
                        {formatSize(pkg.size)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      {isDownloaded ? (
                        <>
                          <Check className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-green-600">
                            已下载 · v{status?.version} · {formatDate(status?.lastChecked!)}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm text-slate-400">未下载</span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {isDownloaded ? (
                        <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleDownload(pkg.id)}
                          disabled={progress > 0 && progress < 100}
                          className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                          {progress > 0 && progress < 100 ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              {progress}%
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4" />
                              下载
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 下载进度条 */}
                  {progress > 0 && progress < 100 && (
                    <div className="mt-3 h-1 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
```

---

### Task 7: 修改 App.tsx 集成向导

**Files:**
- Modify: `frontend/src/App.tsx`

**Step 1: 添加新的导入**

在文件顶部添加以下导入：
```typescript
import { SetupWizard } from "./components/SetupWizard";
import { SettingsView } from "./views/SettingsView";
import useResourceStore from "./store/useResourceStore";
import { initializeImagePath } from "./config/imageConfig";
```

**Step 2: 在 AppContent 函数中添加状态和逻辑**

在 `AppContent` 函数开头添加：
```typescript
const [showWizard, setShowWizard] = useState(false);
const { wizardCompleted, isAllRequiredReady } = useResourceStore();
```

在 `useEffect(() => { ... }, [characters.length, setCharacterList]);` 后添加：
```typescript
// 初始化图片路径
useEffect(() => {
  initializeImagePath();
}, []);

// 检查是否显示向导
useEffect(() => {
  if (!wizardCompleted && !isAllRequiredReady()) {
    setShowWizard(true);
  }
}, [wizardCompleted, isAllRequiredReady]);
```

**Step 3: 在 return JSX 的最外层 div 内添加向导组件**

在 `<div className="h-screen flex ...">` 的开头添加：
```typescript
{showWizard && (
  <SetupWizard
    onComplete={() => setShowWizard(false)}
    onClose={() => setShowWizard(false)}
  />
)}
```

**Step 4: 添加设置路由**

在 `<Routes>` 中的 `/map` 路由后添加：
```typescript
<Route
  path="/settings"
  element={<SettingsView />}
/>
```

---

### Task 8: 修改 constants.ts 添加设置导航

**Files:**
- Modify: `frontend/src/constants.ts`

```typescript
import { Droplet, Wind, Flame, Sun, Zap, Moon, Check, Home, Users, Sword, Package, Ghost, Map, Settings } from 'lucide-react';

// 在 navGroups 中添加设置页面
export const navGroups = [
  {
    title: '',
    items: [
      { id: 'home', label: '首页', icon: Home },
    ]
  },
  {
    title: '图鉴',
    items: [
      { id: 'characters', label: '角色', icon: Users },
      { id: 'weapons', label: '武器', icon: Sword },
      { id: 'magic_wedge', label: '魔之楔', icon: Package },
      { id: 'magic_spirit', label: '魔灵', icon: Ghost },
    ]
  },
  {
    title: '工具',
    items: [
      { id: 'map', label: '地图', icon: Map },
    ]
  },
  {
    title: '系统',
    items: [
      { id: 'settings', label: '设置', icon: Settings },
    ]
  }
];
```

---

### Task 9: 添加 Settings 路由

**Files:**
- Modify: `frontend/src/App.tsx`

```typescript
// 在 Routes 中添加设置页面路由
<Route path="/settings" element={<SettingsView />} />
```

---

## 验证计划

1. **开发环境验证**
   ```bash
   cd frontend
   npm run dev
   ```
   - 首次访问应显示配置向导
   - 选择资源包后应显示下载进度
   - 完成向导后应正常显示首页

2. **Electron 环境验证**（待 Electron 集成后）
   - 验证资源下载到 `userData/resources/` 目录
   - 验证 `file://` 协议图片正常显示
   - 验证设置页面资源状态正确

3. **Web 环境验证**（AI Studio）
   - 验证使用相对路径图片正常显示
   - 验证向导可跳过

---

## 待完成事项（集成 Electron 后）

1. **Electron 主进程 IPC 配置**
   ```typescript
   // main.js / main.ts
   ipcMain.handle('get-user-data-path', () => {
     return app.getPath('userData');
   });
   ```

2. 配置资源打包脚本，将资源上传到 CDN
3. 实现真实的资源下载（替换模拟代码）
4. 实现 MD5 校验逻辑
5. 实现版本检查和增量更新
