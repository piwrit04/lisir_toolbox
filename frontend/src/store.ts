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
  collected: boolean;
}

interface AppState {
  characters: Character[];
  setCharacterList: (characters: Character[]) => void;
  toggleCharacterCollected: (id: string) => void;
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
          char.id === id ? { ...char, collected: !char.collected } : char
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
