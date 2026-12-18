import React from 'react';
import { Code2, Sparkles, Keyboard, Mouse, Coffee, Play } from 'lucide-react';
import { SHIRT_COLORS } from '../../data/gameData';
import { sound } from '../../utils/sound';

export default function StartScreen({
  playerName,
  setPlayerName,
  shirtColor,
  setShirtColor,
  onStart,
}) {
  const handleStart = (e) => {
    e.preventDefault();
    sound.levelUp();
    onStart();
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-4 bg-slate-950/40 backdrop-blur-[3px]">
      <div className="w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-3xl bg-slate-900/90 border border-white/15 shadow-2xl p-5 sm:p-8 text-white">
        {/* Header Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-bold tracking-wide uppercase">
            <Code2 className="w-3.5 h-3.5" /> 3D Career Simulator
          </span>
          <span className="text-xs text-slate-400 font-medium">Low-Poly Tech Office</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight bg-gradient-to-r from-sky-300 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
          DevLife 3D
        </h1>
        <p className="text-sm sm:text-base font-semibold text-slate-300 mt-1">
          From Intern to CTO — Simulasi Kehidupan Programmer
        </p>

        <form onSubmit={handleStart} className="mt-6 space-y-5">
          {/* Character Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Nama Karakter
            </label>
            <input
              type="text"
              maxLength={18}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Masukkan namamu..."
              className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-slate-800/90 border border-slate-700 focus:border-sky-400 focus:outline-none text-base text-white font-semibold placeholder:text-slate-500 transition"
            />
          </div>

          {/* Avatar Shirt Color */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Warna Baju Avatar
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {SHIRT_COLORS.map((c) => {
                const active = shirtColor === c.hex;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setShirtColor(c.hex);
                    }}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition cursor-pointer ${
                      active
                        ? 'border-white bg-white/15 scale-105 shadow-lg'
                        : 'border-white/10 bg-slate-800/60 hover:bg-slate-800'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-full border-2 border-white/60 shadow-inner"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-[10px] font-medium text-slate-300 truncate w-full text-center">
                      {c.label.split(' ')[1]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Controls Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-slate-800/70 border border-white/10 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Keyboard className="w-4 h-4 text-sky-400 shrink-0" />
              <span>
                <strong className="text-white">WASD / Panah</strong> untuk berjalan
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Mouse className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong className="text-white">Drag Mouse</strong> putar kamera
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Coffee className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong className="text-white">Tombol E</strong> interaksi & kopi
              </span>
            </div>
          </div>

          {/* Start Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 hover:brightness-110 active:scale-[0.99] font-extrabold text-base text-white shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            Mulai Magang (Start Game)
            <Sparkles className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
