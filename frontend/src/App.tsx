import React, { useState, useRef, useEffect } from "react";
import { ArrowUp, Package } from "lucide-react";
import { BrowserRouter, Routes, Route, useLocation, useMatch } from "react-router-dom";
import { HomeView } from "./views/HomeView";
import { Sidebar } from "./components/Sidebar";
import { MobileHeader } from "./components/MobileHeader";
import { MobileMenu } from "./components/MobileMenu";
import { TopHeader } from "./components/TopHeader";
import { CharacterView } from "./views/CharacterView";
import { CharacterDetailView } from "./views/CharacterDetailView";
import { allLegacyCharacters } from "./data";
import useAppStore from "./store";

function AppContent() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();
  const { characters, setCharacterList } = useAppStore();

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (characters.length === 0) {
      setCharacterList(allLegacyCharacters.map(c => ({ ...c, resonance: 0 })));
    } else {
      const currentIds = new Set(characters.map(c => c.id));
      const newIds = new Set(allLegacyCharacters.map(c => c.id));
      const hasMissing = [...newIds].some(id => !currentIds.has(id));
      if (hasMissing) {
        const existingData = new Map(characters.map(c => [c.id, { collected: c.collected, resonance: c.resonance }]));
        const updatedCharacters = allLegacyCharacters.map(c => ({
          ...c,
          collected: existingData.get(c.id)?.collected ?? true,
          resonance: existingData.get(c.id)?.resonance ?? 0,
        }));
        setCharacterList(updatedCharacters);
      }
    }
  }, [characters.length, setCharacterList]);

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeNav = location.pathname.split('/')[1] || "home";
  const isCharacterDetail = useMatch('/characters/:id');

  return (
    <div className="h-screen flex font-sans bg-slate-50 text-text-main overflow-hidden">
      {!isCharacterDetail && (
        <>
          <Sidebar
            activeNav={activeNav}
            isSidebarCollapsed={isSidebarCollapsed}
            setIsSidebarCollapsed={setIsSidebarCollapsed}
          />

          <MobileHeader
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />

          <MobileMenu
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            activeNav={activeNav}
          />
        </>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col h-full overflow-hidden relative ${!isCharacterDetail ? 'pt-16 md:pt-0' : ''}`}>
        {!isCharacterDetail && <TopHeader />}

        {/* Scrollable Content Section */}
        <div
          className={`flex-1 overflow-y-auto w-full mx-auto hide-scrollbar flex flex-col ${!isCharacterDetail ? 'max-w-[1600px]' : ''}`}
          ref={scrollContainerRef}
        >
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/home" element={<HomeView />} />
            <Route
              path="/characters"
              element={<CharacterView />}
            />
            <Route
              path="/characters/:id"
              element={<CharacterDetailView />}
            />
            <Route
              path="/weapons"
              element={
                <div className="flex-1 flex flex-col items-center justify-center text-text-muted min-h-[400px]">
                  <Package className="w-16 h-16 mb-4 text-slate-300" />
                  <p className="text-lg font-medium">该功能正在开发中...</p>
                </div>
              }
            />
            <Route
              path="/magic_wedge"
              element={
                <div className="flex-1 flex flex-col items-center-center text-text-muted min-h-[400px]">
                  <Package className="w-16 h-16 mb-4 text-slate-300" />
                  <p className="text-lg font-medium">该功能正在开发中...</p>
                </div>
              }
            />
            <Route
              path="/magic_spirit"
              element={
                <div className="flex-1 flex flex-col items-center justify-center text-text-muted min-h-[400px]">
                  <Package className="w-16 h-16 mb-4 text-slate-300" />
                  <p className="text-lg font-medium">该功能正在开发中...</p>
                </div>
              }
            />
            <Route
              path="/map"
              element={
                <div className="flex-1 flex flex-col items-center justify-center text-text-muted min-h-[400px]">
                  <Package className="w-16 h-16 mb-4 text-slate-300" />
                  <p className="text-lg font-medium">该功能正在开发中...</p>
                </div>
              }
            />
          </Routes>
        </div>
      </main>

      {/* Floating Action Button (Back to top) */}
      {!isCharacterDetail && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:bg-primary-dark hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center z-40 group"
        >
          <ArrowUp className="w-6 h-6 group-hover:animate-bounce" />
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
