
import React, { useState } from 'react';
import { askBlackMamba } from '../services/geminiService';
import { VisualDisplay } from './VisualDisplay';
import { MathResponse } from '../types';

export const AICoach: React.FC = () => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<MathResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const result = await askBlackMamba(query);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="p-8 glass rounded-[2.5rem] border border-lime-500/20 relative overflow-hidden shadow-2xl">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-lime-500/5 blur-[100px] rounded-full"></div>
      
      <div className="space-y-8">
        <header className="flex items-center gap-4">
          <div className="w-12 h-12 mamba-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-lime-500/20 rotate-3">
             <svg viewBox="0 0 24 24" className="w-8 h-8 text-black fill-current"><path d="M12,2C6.47,2,2,6.47,2,12s4.47,10,10,10,10-4.47,10-10S17.53,2,12,2Zm5,13.59L15.59,17,12,13.41,8.41,17,7,15.59,10.59,12,7,8.41,8.41,7,12,10.59,15.59,7,17,8.41,13.41,12,17,15.59Z"/></svg>
          </div>
          <div>
            <h3 className="text-3xl font-black font-display tracking-tight text-white italic">BLACK MAMBA AI</h3>
            <p className="text-lime-400/80 text-xs font-bold uppercase tracking-[0.2em]">Responde con Gráficos en tiempo real</p>
          </div>
        </header>

        <form onSubmit={handleAsk} className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ej: ¿Qué es 3/4 de 500g? o ¿Cómo paso 15% a fracción?"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-slate-600 focus:outline-none focus:border-lime-500/50 transition-all text-lg pr-32"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 px-6 bg-lime-500 hover:bg-lime-400 text-black font-black rounded-xl transition-all disabled:opacity-50"
          >
            {loading ? "..." : "PREGUNTAR"}
          </button>
        </form>

        {response && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-6">
              <div className="p-6 bg-lime-500/5 border border-lime-500/20 rounded-3xl">
                <span className="text-[10px] font-black text-lime-400 uppercase tracking-widest block mb-2">Respuesta</span>
                <p className="text-2xl font-bold text-white leading-tight">{response.answer}</p>
              </div>
              <div className="p-6 bg-slate-900/40 rounded-3xl border border-white/5">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Explicación Visual</span>
                <p className="text-slate-300 leading-relaxed font-medium">{response.explanation}</p>
              </div>
            </div>
            
            <div className="flex flex-col justify-center items-center p-6 glass rounded-3xl border border-white/5 min-h-[250px] relative">
              <span className="absolute top-4 left-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Visualización de Datos</span>
              <VisualDisplay data={response.visualData} />
              {response.visualData.type === 'none' && (
                <div className="text-center opacity-30 italic text-sm">No hay gráfico disponible para esta pregunta</div>
              )}
            </div>
          </div>
        )}

        {!response && !loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-40">
            {["¿Cuánto es el 20% de 80?", "1/2 de 1.5kg", "Fracción de 0.75", "¿Cómo sumo 1/4 y 1/2?"].map(q => (
              <button key={q} onClick={() => {setQuery(q)}} className="p-3 border border-white/10 rounded-xl text-[10px] font-bold hover:bg-white/5 transition-colors uppercase">
                {q}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
