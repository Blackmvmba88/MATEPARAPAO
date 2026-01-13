
import React, { useState, useMemo } from 'react';

interface FractionVisualizerProps {
  theme?: 'mamba' | 'pao';
}

export const FractionVisualizer: React.FC<FractionVisualizerProps> = ({ theme = 'mamba' }) => {
  const [slicesSelected, setSlicesSelected] = useState(2);
  const [totalSlices, setTotalSlices] = useState(10);
  const [totalWeight, setTotalWeight] = useState(800);

  const percentage = ((slicesSelected / totalSlices) * 100).toFixed(0);
  const weightPerSlice = totalWeight / totalSlices;
  const currentWeight = (slicesSelected * weightPerSlice).toFixed(1);

  // Colors based on theme
  const accentColor = theme === 'mamba' ? '#a3e635' : '#ec4899'; // Lime or Pink
  const secondaryAccent = theme === 'mamba' ? '#10b981' : '#fb7185'; // Emerald or Rose

  // Generate SVG paths for each slice
  const slicePaths = useMemo(() => {
    const paths = [];
    const centerX = 150;
    const centerY = 150;
    const radius = 130;
    const angleStep = (2 * Math.PI) / totalSlices;

    for (let i = 0; i < totalSlices; i++) {
      const startAngle = i * angleStep - Math.PI / 2;
      const endAngle = (i + 1) * angleStep - Math.PI / 2;

      const x1 = centerX + radius * Math.cos(startAngle);
      const y1 = centerY + radius * Math.sin(startAngle);
      const x2 = centerX + radius * Math.cos(endAngle);
      const y2 = centerY + radius * Math.sin(endAngle);

      const largeArcFlag = angleStep > Math.PI ? 1 : 0;

      const d = [
        `M ${centerX} ${centerY}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
        'Z'
      ].join(' ');

      paths.push({
        id: i,
        d,
        isSelected: i < slicesSelected
      });
    }
    return paths;
  }, [totalSlices, slicesSelected]);

  const handleSliceClick = (index: number) => {
    setSlicesSelected(index + 1);
  };

  return (
    <div className={`p-8 glass rounded-[2.5rem] space-y-10 border shadow-2xl relative overflow-hidden transition-colors duration-500 ${theme === 'mamba' ? 'border-lime-500/20' : 'border-pink-500/20'}`}>
      <div className={`absolute -top-24 -left-24 w-64 h-64 blur-[100px] rounded-full opacity-10 ${theme === 'mamba' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
      
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 space-y-8 w-full">
          <div>
            <h3 className="text-3xl font-black font-display text-white italic uppercase tracking-tight">
              Rueda de <span className="mamba-text">Fracciones Interactiva</span>
            </h3>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">Toca las rebanadas para seleccionarlas</p>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className={`text-sm font-black uppercase tracking-widest italic accent-text`}>¿Cuántas quieres? (Numerador)</label>
                <span className="text-3xl font-black text-white">{slicesSelected}</span>
              </div>
              <input 
                type="range" min="1" max={totalSlices} value={slicesSelected} 
                onChange={(e) => setSlicesSelected(parseInt(e.target.value))}
                style={{ accentColor: accentColor }}
                className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className={`text-sm font-black uppercase tracking-widest italic opacity-80 accent-text`}>¿En cuánto cortamos? (Denominador)</label>
                <span className="text-3xl font-black text-white">{totalSlices}</span>
              </div>
              <input 
                type="range" min="2" max="24" step="1" value={totalSlices} 
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setTotalSlices(val);
                  if (slicesSelected > val) setSlicesSelected(val);
                }}
                style={{ accentColor: secondaryAccent }}
                className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className={`p-6 rounded-3xl border border-white/5 text-center hover:scale-105 transition-transform bg-white/[0.02]`}>
              <span className={`block text-[10px] uppercase tracking-widest accent-text font-black mb-2`}>Porcentaje</span>
              <span className="text-4xl font-black text-white">{percentage}%</span>
            </div>
            <div className={`p-6 rounded-3xl border border-white/5 text-center hover:scale-105 transition-transform bg-white/[0.02]`}>
              <span className={`block text-[10px] uppercase tracking-widest accent-text font-black mb-2`}>Peso Total</span>
              <span className="text-4xl font-black text-white">{currentWeight}g</span>
            </div>
            <div className="bg-slate-800/40 p-6 rounded-3xl border border-white/5 text-center flex flex-col items-center justify-center hover:scale-105 transition-transform">
              <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">Fracción</span>
              <div className="flex flex-col items-center leading-none">
                <span className="text-3xl font-black text-white">{slicesSelected}</span>
                <div className={`h-1 w-12 my-1 rounded-full accent-bg`}></div>
                <span className="text-2xl font-bold text-slate-400">{totalSlices}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[400px] aspect-square relative flex items-center justify-center p-4">
          <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <circle cx="150" cy="150" r="145" fill="none" stroke={theme === 'mamba' ? '#2a1a0f' : '#2a0f25'} strokeWidth="10" />
            <circle cx="150" cy="150" r="140" fill="#111" stroke="#333" strokeWidth="1" />
            
            {slicePaths.map((slice, i) => (
              <path
                key={i}
                d={slice.d}
                onClick={() => handleSliceClick(i)}
                fill={slice.isSelected ? accentColor : '#1e293b'}
                className={`cursor-pointer transition-all duration-300 stroke-[#000]/40 stroke-[2] hover:opacity-80`}
                style={{
                  filter: slice.isSelected ? `drop-shadow(0 0 8px ${accentColor}88)` : 'none',
                  transformOrigin: '150px 150px',
                  transform: slice.isSelected ? 'scale(1.02)' : 'scale(1)'
                }}
              />
            ))}

            <circle cx="150" cy="150" r="30" className="fill-black stroke-white/10 stroke-2" />
            <text x="150" y="155" textAnchor="middle" fill={accentColor} className="text-[10px] font-black pointer-events-none uppercase">
              {theme === 'mamba' ? 'Mamba' : 'Pao'}
            </text>
          </svg>

          <div className="absolute top-0 right-0 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
            <p className="text-[10px] font-black text-white uppercase tracking-widest">
              Total: {totalSlices} Partes
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex items-start gap-4">
        <div className="text-3xl">{theme === 'mamba' ? '🎯' : '✨'}</div>
        <div>
          <h4 className="text-sm font-black text-white uppercase mb-1">Hack {theme === 'mamba' ? 'Instintivo' : 'Pao'}:</h4>
          <p className="text-slate-400 text-sm font-medium leading-relaxed">
            Puedes <span className={`accent-text font-bold`}>hacer clic directamente en cualquier rebanada</span> del círculo para seleccionarla. 
            Observa cómo al cambiar el denominador, el tamaño de cada pedazo se ajusta. 
            ¡A menor denominador, mayor es cada pedazo!
          </p>
        </div>
      </div>
    </div>
  );
};
