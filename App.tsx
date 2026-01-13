
import React, { useState, useEffect } from 'react';
import { MathTab } from './types';
import { FractionVisualizer } from './components/FractionVisualizer';
import { WeightMaster } from './components/WeightMaster';
import { AICoach } from './components/AICoach';
import { MathTricks } from './components/MathTricks';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MathTab>(MathTab.FRACTIONS);
  const [theme, setTheme] = useState<'mamba' | 'pao'>('mamba');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 selection:bg-accent-primary selection:text-black">
      {/* Banner Especial para Diego */}
      <div className="w-full mamba-gradient py-2 text-center text-black text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">
        🚀 ¡PARA DIEGO! Esta aplicación la hicimos para ti en menos de media hora. ¡DISFRÚTALA CRACK! 🚀
      </div>

      {/* Visual background elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] blur-[140px] rounded-full transition-colors duration-1000 ${theme === 'mamba' ? 'bg-lime-500/5' : 'bg-pink-500/5'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[140px] rounded-full transition-colors duration-1000 ${theme === 'mamba' ? 'bg-emerald-500/5' : 'bg-rose-500/5'}`}></div>
      </div>

      <header className="sticky top-0 z-50 glass border-b border-white/5 px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 mamba-gradient rounded-2xl flex items-center justify-center shadow-2xl transition-transform hover:scale-110 cursor-pointer group">
             <span className="text-black font-black text-2xl font-display group-hover:rotate-12 transition-transform">{theme === 'mamba' ? 'BM' : 'PA'}</span>
          </div>
          <div>
            <h1 className="text-2xl font-black font-display tracking-tight text-white leading-none">
              {theme === 'mamba' ? 'BLACK' : 'THEME'}<span className="mamba-text uppercase">{theme === 'mamba' ? 'MAMBA' : 'PAO'}</span>
            </h1>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Math Intelligence Unit</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <nav className="flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-xl overflow-x-auto max-w-full">
            {[
              { id: MathTab.FRACTIONS, label: 'FRACCIONES' },
              { id: MathTab.AI_TUTOR, label: 'TUTOR IA' },
              { id: MathTab.WEIGHTS, label: 'PESOS' },
              { id: MathTab.TRICKS, label: 'TRUCOS' },
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as MathTab)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black tracking-widest transition-all whitespace-nowrap ${activeTab === tab.id ? 'accent-bg text-black shadow-lg shadow-accent-primary/20' : 'text-slate-500 hover:text-white'}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
              <button 
                onClick={() => setTheme('mamba')}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${theme === 'mamba' ? 'bg-lime-500 text-black' : 'text-slate-500'}`}
                title="Mamba Theme"
              >
                🐍
              </button>
              <button 
                onClick={() => setTheme('pao')}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${theme === 'pao' ? 'bg-pink-500 text-black' : 'text-slate-500'}`}
                title="Pao Theme"
              >
                💖
              </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 md:p-12 space-y-16">
        <section className="text-center space-y-6">
          <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.9] font-display">
            MATEMÁTICAS CON <br/>
            <span className="mamba-text italic">{theme === 'mamba' ? 'ESTILO LETAL.' : 'MAGIA ROSA.'}</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto font-medium">
            Entiende fracciones, pesos y porcentajes sin esfuerzo. <br className="hidden md:block"/> Pregunta lo que sea y BlackMamba lo visualizará para ti.
          </p>
        </section>

        <div className="transition-all duration-700 ease-in-out">
          {activeTab === MathTab.FRACTIONS && <FractionVisualizer theme={theme} />}
          {activeTab === MathTab.AI_TUTOR && <AICoach />}
          {activeTab === MathTab.WEIGHTS && <WeightMaster />}
          {activeTab === MathTab.TRICKS && <MathTricks />}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-30">
           <div className="p-6 border border-white/10 rounded-3xl text-center space-y-2">
              <span className="text-3xl">⚡</span>
              <p className="text-[10px] font-black uppercase tracking-widest">Velocidad Extrema</p>
           </div>
           <div className="p-6 border border-white/10 rounded-3xl text-center space-y-2">
              <span className="text-3xl">{theme === 'mamba' ? '🐍' : '💎'}</span>
              <p className="text-[10px] font-black uppercase tracking-widest">Precisión {theme === 'mamba' ? 'Mamba' : 'Pao'}</p>
           </div>
           <div className="p-6 border border-white/10 rounded-3xl text-center space-y-2">
              <span className="text-3xl">📊</span>
              <p className="text-[10px] font-black uppercase tracking-widest">Feedback Visual</p>
           </div>
        </div>

        <footer className="pt-20 border-t border-white/5 text-center pb-12 space-y-6">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">
              Creada el: 24 de mayo de 2024
            </p>
            <p className="text-lg font-black font-display mamba-text tracking-tight uppercase">
              Iyari Gómez • Ingeniero Senior
            </p>
          </div>
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.5em] opacity-50">
            {theme === 'mamba' ? 'BlackMamba' : 'PaoTheme'} Protocol • 2024 • Powered by Gemini AI
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
