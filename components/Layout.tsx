
import React from 'react';
import { Home, History, Info as InfoIcon } from 'lucide-react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  onViewChange: (view: AppView) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-xl relative">
      {/* Header */}
      <header className="p-4 border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
          6Hats Thinking
        </h1>
        <button 
          onClick={() => onViewChange('home')}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <InfoIcon size={20} className="text-slate-500" />
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-4 pb-24">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-md border-t flex justify-around items-center p-3 z-10">
        <button 
          onClick={() => onViewChange('home')}
          className={`flex flex-col items-center gap-1 transition-all ${activeView === 'home' || activeView === 'input' ? 'text-blue-600 scale-105' : 'text-slate-400'}`}
        >
          <Home size={24} />
          <span className="text-[10px] font-medium">Inicio</span>
        </button>
        
        <button 
          onClick={() => onViewChange('input')}
          className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg -mt-8 hover:scale-105 transition-transform active:scale-95"
        >
          <span className="font-bold text-lg">+</span>
        </button>

        <button 
          onClick={() => onViewChange('history')}
          className={`flex flex-col items-center gap-1 transition-all ${activeView === 'history' ? 'text-blue-600 scale-105' : 'text-slate-400'}`}
        >
          <History size={24} />
          <span className="text-[10px] font-medium">Historial</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
