// 数据模块的统一导出入口
export * from './types';
export * from './characters';

// 工具函数
import { allCharacters, characterDataMap } from './characters';
import type { Character } from './types';

// 基础工具函数
export function getCharacterById(id: string): Character | undefined {
  return characterDataMap[id];
}

export function getCharacters(): Character[] {
  return allCharacters;
}

// 元素映射（向后兼容）
const elementMap: { [key: string]: string } = {
  'Hydro': 'hydro',
  'Anemo': 'anemo',
  'Pyro': 'pyro',
  'Lumino': 'lumino',
  'Electro': 'electro',
  'Umbro': 'umbro',
};

// 向后兼容：导出旧格式数据
export function getLegacyCharacterById(id: string) {
  const char = getCharacterById(id);
  if (!char) return undefined;

  return {
    id: char.id,
    name: char.name,
    nameEn: char.englishName,
    element: elementMap[char.element] || 'umbro',
    weapon: char.meleeWeapon || char.rangedWeapon,
    rarity: 5,
    region: '枫丹',
    birthplace: char.birthplace,
    faction: char.faction,
    constellation: '',
    birthday: char.birthday,
    cv: char.voiceActor,
    gender: char.gender,
    image: char.image,
    collected: true,
    story: char.description,
  };
}

export const legacyCharacters = allCharacters.map(char => {
  return {
    id: char.id,
    name: char.name,
    nameEn: char.englishName,
    element: elementMap[char.element] || 'umbro',
    weapon: char.meleeWeapon || char.rangedWeapon,
    rarity: 5,
    region: '枫丹',
    birthplace: char.birthplace,
    faction: char.faction,
    constellation: '',
    birthday: char.birthday,
    cv: char.voiceActor,
    gender: char.gender,
    image: char.image,
    cardImage: `/images/card/${char.id}.png`,
    collected: true,
    story: char.description,
  };
});

export const characters = legacyCharacters;
export const allLegacyCharacters = legacyCharacters;
