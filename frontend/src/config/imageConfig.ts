/**
 * 图片资源配置文件
 *
 * 用于管理本地图片资源的基础路径。
 * Electron 桌面应用场景下，用户可通过设置界面自定义图片目录。
 */

// 开发模式下的基础路径（相对于 public 目录）
// 打包后public静态资源在应用根目录下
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
 * 拼接完整图片路径
 * @param relativePath 相对于基础目录的路径，如 'card/fushu.png'
 */
export function getImageUrl(relativePath: string): string {
  // 如果已经是完整 URL（包含 http 或 data:），直接返回
  if (relativePath.startsWith('http') || relativePath.startsWith('data:')) {
    return relativePath;
  }
  return `${imageBasePath}/${relativePath}`;
}

/**
 * 获取角色卡面图片路径
 * @param filename 卡面文件名
 */
export function getCardImageUrl(filename: string): string {
  return getImageUrl(`card/${filename}`);
}

/**
 * 获取角色立绘图片路径
 * @param filename 立绘文件名
 */
export function getPortraitImageUrl(filename: string): string {
  return getImageUrl(`portrait/${filename}`);
}

/**
 * 获取皮肤立绘图片路径
 * @param filename 皮肤文件名
 */
export function getSkinImageUrl(filename: string): string {
  return getImageUrl(`skin/${filename}`);
}

// 导出默认配置
export const imageConfig = {
  basePath: imageBasePath,
};
