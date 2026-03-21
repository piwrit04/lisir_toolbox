/**
 * 鍥剧墖璧勬簮閰嶇疆鏂囦欢
 *
 * 鐢ㄤ簬绠＄悊鏈湴鍥剧墖璧勬簮鐨勫熀纭€璺緞銆? * Electron 妗岄潰搴旂敤鍦烘櫙涓嬶紝鐢ㄦ埛鍙€氳繃璁剧疆鐣岄潰鑷畾涔夊浘鐗囩洰褰曘€? */

// 寮€鍙戞ā寮忎笅鐨勫熀纭€璺緞锛堢浉瀵逛簬 public 鐩綍锛?// 鎵撳寘鍚巔ublic闈欐€佽祫婧愬湪搴旂敤鏍圭洰褰曚笅
const DEV_IMAGE_BASE = '/images';

// 褰撳墠閰嶇疆鐨勫浘鐗囧熀纭€璺緞
let imageBasePath: string = DEV_IMAGE_BASE;

/**
 * 鑾峰彇褰撳墠閰嶇疆鐨勫浘鐗囧熀纭€璺緞
 */
export function getImageBasePath(): string {
  return imageBasePath;
}

/**
 * 璁剧疆鍥剧墖鍩虹璺緞锛堢敤浜?Electron 绛夋闈㈠簲鐢級
 * @param basePath 鍥剧墖璧勬簮鐨勫熀纭€鐩綍
 */
export function setImageBasePath(basePath: string): void {
  imageBasePath = basePath;
}

/**
 * 鎷兼帴瀹屾暣鍥剧墖璺緞
 * @param relativePath 鐩稿浜庡熀纭€鐩綍鐨勮矾寰勶紝濡?'card/fushu.png'
 */
export function getImageUrl(relativePath: string): string {
  // 濡傛灉宸茬粡鏄畬鏁?URL锛堝寘鍚?http 鎴?data:锛夛紝鐩存帴杩斿洖
  if (relativePath.startsWith('http') || relativePath.startsWith('data:')) {
    return relativePath;
  }
  return `${imageBasePath}/${relativePath}`;
}

/**
 * 鑾峰彇瑙掕壊鍗￠潰鍥剧墖璺緞
 * @param filename 鍗￠潰鏂囦欢鍚? */
export function getCardImageUrl(filename: string): string {
  return getImageUrl(`card/${filename}`);
}

/**
 * 鑾峰彇瑙掕壊绔嬬粯鍥剧墖璺緞
 * @param filename 绔嬬粯鏂囦欢鍚? */
export function getPortraitImageUrl(filename: string): string {
  return getImageUrl(`portrait/${filename}`);
}

/**
 * 鑾峰彇鐨偆绔嬬粯鍥剧墖璺緞
 * @param filename 鐨偆鏂囦欢鍚? */
export function getSkinImageUrl(filename: string): string {
  return getImageUrl(`skin/${filename}`);
}

// 瀵煎嚭榛樿閰嶇疆
export const imageConfig = {
  basePath: imageBasePath,
};
