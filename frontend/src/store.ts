import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Character {
  id: string;
  name: string;
  nameEn: string;
  element: string;
  weapon: string;
  rarity: number;
  region: string;
  image: string;
  cardImage: string;
  collected: boolean;
  resonance: number;
  aliases?: string[];
}

interface AppState {
  characters: Character[];
  setCharacterList: (characters: Character[]) => void;
  toggleCharacterCollected: (id: string) => void;
  setCharacterResonance: (id: string, resonance: number) => void;
  updateCharacter: (id: string, updates: Partial<Character>) => void;
  resetCharacters: () => void;
}

const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      characters: [],
      
      setCharacterList: (characters) => set({ characters }),
      
      toggleCharacterCollected: (id) => set((state) => ({
        characters: state.characters.map((char) =>
          char.id === id ? { ...char, collected: !char.collected, resonance: 0 } : char
        ),
      })),
      
      setCharacterResonance: (id, resonance) => set((state) => ({
        characters: state.characters.map((char) =>
          char.id === id ? { ...char, resonance } : char
        ),
      })),
      
      updateCharacter: (id, updates) => set((state) => ({
        characters: state.characters.map((char) =>
          char.id === id ? { ...char, ...updates } : char
        ),
      })),
      
      resetCharacters: () => set({ characters: [] }),
    }),
    {
      name: 'lisir-toolbox-storage',
      partialize: (state) => ({
        characters: state.characters,
      }),
    }
  )
);

export default useAppStore;
