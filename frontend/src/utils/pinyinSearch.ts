import { pinyin } from 'pinyin-pro';

interface SearchableItem {
  name: string;
  nameEn: string;
  aliases?: string[];
}

function getFullPinyin(text: string): string {
  return pinyin(text, { toneType: 'none' }).replace(/\s+/g, '').toLowerCase();
}

function getInitials(text: string): string {
  return pinyin(text, { pattern: 'first', toneType: 'none' }).replace(/\s+/g, '').toLowerCase();
}

function getFullPinyinArray(text: string): string[] {
  return pinyin(text, { toneType: 'none', type: 'array' }).map(p => p.toLowerCase());
}

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (a.charAt(j - 1) === b.charAt(i - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

function fuzzyMatch(text: string, query: string, maxDistance: number = 1): boolean {
  if (text.includes(query)) return true;
  if (Math.abs(text.length - query.length) > maxDistance) return false;
  return levenshteinDistance(text, query) <= maxDistance;
}

function matchPinyinSequence(pinyinArray: string[], query: string): boolean {
  const lowerQuery = query.toLowerCase();
  
  let queryIndex = 0;
  for (const py of pinyinArray) {
    let matched = 0;
    for (let i = 0; i < py.length && queryIndex + matched < lowerQuery.length; i++) {
      if (py[i] === lowerQuery[queryIndex + matched]) {
        matched++;
      }
    }
    if (matched > 0) {
      queryIndex += matched;
    }
  }
  
  return queryIndex >= lowerQuery.length;
}

export function fuzzySearch(item: SearchableItem, query: string): boolean {
  if (!query.trim()) return true;
  
  const lowerQuery = query.toLowerCase().trim();
  const { name, nameEn, aliases = [] } = item;

  if (name.toLowerCase().includes(lowerQuery)) return true;
  if (nameEn.toLowerCase().includes(lowerQuery)) return true;

  for (const alias of aliases) {
    if (alias.toLowerCase().includes(lowerQuery)) return true;
  }

  const fullPinyin = getFullPinyin(name);
  if (fullPinyin.includes(lowerQuery)) return true;

  const initials = getInitials(name);
  if (initials.includes(lowerQuery)) return true;

  const pinyinArray = getFullPinyinArray(name);
  if (matchPinyinSequence(pinyinArray, lowerQuery)) return true;

  if (fuzzyMatch(fullPinyin, lowerQuery)) return true;
  if (fuzzyMatch(initials, lowerQuery)) return true;
  if (fuzzyMatch(name.toLowerCase(), lowerQuery)) return true;
  if (fuzzyMatch(nameEn.toLowerCase(), lowerQuery)) return true;

  for (const alias of aliases) {
    const aliasPinyin = getFullPinyin(alias);
    if (aliasPinyin.includes(lowerQuery)) return true;
    if (fuzzyMatch(alias.toLowerCase(), lowerQuery)) return true;
  }

  return false;
}

export function searchCharacters(
  characters: Array<SearchableItem & { id: string; element: string }>,
  query: string,
  elementFilter?: string
): Array<SearchableItem & { id: string; element: string }> {
  return characters.filter(c => {
    const matchesElement = !elementFilter || elementFilter === 'all' || c.element === elementFilter;
    const matchesSearch = fuzzySearch(c, query);
    return matchesElement && matchesSearch;
  });
}
