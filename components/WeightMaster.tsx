
import React, { useState } from 'react';

export const WeightMaster: React.FC = () => {
  const [weightGrams, setWeightGrams] = useState(500);
  const MAX_WEIGHT = 2000; // 2kg

  const kgValue = (weightGrams / 1000).toFixed(2);
  
  // Simple fraction reducer
  const getFraction = (g: number) => {
    if (g === 250) return "1/4";
    if (g === 500) return "1/2";
    if (g === 750) return "3/4";
    if (g === 1000) return "1/1";
    if (g === 1250) return "5/4";
    if (g === 1500) return "3/2";
    if (g === 1750) return "7/4";
    if (g === 2000) return "2/1";
    return null;
  };

  const fraction = getFraction(weightGrams);

  return (
    <div className="p-6 glass rounded-3xl space-y-8 border border-emerald-500/20">
      <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
        Maestro de Pesos y Conversiones
      </h3>

      <div className="flex flex-col items-center gap-8">
        <div className="relative w-full max-w-md bg-slate-800 h-4 rounded-full overflow-hidden border border-slate-700">
           <div 
             className="absolute left-0 top-0 h-full bg-emerald-500 transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.5)]"
             style={{ width: `${(weightGrams / MAX_WEIGHT) * 100}%` }}
           ></div>
        </div>

        <input 
          type="range" min="0" max={MAX_WEIGHT} step="50" value={weightGrams} 
          onChange={(e) => setWeightGrams(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 text-center group hover:border-emerald-500/50 transition-colors">
            <span className="block text-xs uppercase tracking-widest text-emerald-400 mb-2 font-bold">Gramos (g)</span>
            <span className="text-4xl font-black text-white">{weightGrams}</span>
          </div>
          
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 text-center group hover:border-teal-500/50 transition-colors">
            <span className="block text-xs uppercase tracking-widest text-teal-400 mb-2 font-bold">Kilogramos (kg)</span>
            <span className="text-4xl font-black text-white">{kgValue}</span>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 text-center flex flex-col items-center justify-center group hover:border-indigo-500/50 transition-colors">
            <span className="block text-xs uppercase tracking-widest text-indigo-400 mb-2 font-bold">Fracción de kg</span>
            {fraction ? (
              <span className="text-4xl font-black text-white">{fraction}</span>
            ) : (
              <span className="text-xl font-bold text-slate-500 italic">~ {Math.round(weightGrams/1000 * 100)}/100</span>
            )}
          </div>
        </div>

        <div className="w-full p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-sm text-emerald-200/80 italic text-center">
          Dato curioso: {(weightGrams * 0.035274).toFixed(1)} onzas aprox. ¡Sigue experimentando con el deslizador!
        </div>
      </div>
    </div>
  );
};
