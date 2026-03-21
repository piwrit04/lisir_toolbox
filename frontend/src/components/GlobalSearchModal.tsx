import React, { useState, useEffect, useRef } from 'react';
import { Search, X, GripHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useAppStore from '../store';
import { fuzzySearch } from '../utils/pinyinSearch';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { characters } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    } else {
      setQuery('');
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredCharacters = query.trim() === '' ? [] : characters.filter(c => 
    fuzzySearch(c, query)
  ).slice(0, 5); // Limit to 5 results

  const handleSelect = (id: string) => {
    navigate(`/characters/${id}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] sm:pt-[15vh]">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 mx-4">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50 cursor-move">
          <div className="flex items-center gap-2 text-slate-500">
            <GripHorizontal className="w-4 h-4" />
            <span className="text-sm font-medium">全局搜索</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center justify-center px-2 py-1 rounded-md border border-slate-200 bg-white text-[10px] font-medium text-slate-400">
              Esc
            </div>
            <button 
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-slate-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索..."
              className="w-full pl-12 pr-4 py-3 bg-white border-2 border-primary/20 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10 transition-all text-lg"
            />
          </div>
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto max-h-[400px] px-2 pb-2">
          {query.trim() !== '' && (
            <div className="px-2">
              <div className="text-xs font-bold text-slate-400 mb-2 px-2">角色</div>
              {filteredCharacters.length > 0 ? (
                <div className="space-y-1">
                  {filteredCharacters.map(char => (
                    <button
                      key={char.id}
                      onClick={() => handleSelect(char.id)}
                      className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded-xl transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img src={char.image} alt={char.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" referrerPolicy="no-referrer" />
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-bold text-slate-700">{char.name}</span>
                          <span className="text-[11px] text-slate-500">{char.nameEn}</span>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity pr-2">跳转</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-slate-400 text-sm">
                  未找到相关结果
                </div>
              )}
            </div>
          )}
          {query.trim() === '' && (
            <div className="py-12 text-center text-slate-400 text-sm">
              输入关键字开始搜索
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-400">
          <span>拖动顶部标题栏可移动窗口</span>
          <span>{filteredCharacters.length} 个结果</span>
        </div>
      </div>
    </div>
  );
}
