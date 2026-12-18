import React from 'react';
import { Trophy, AlertOctagon, RotateCcw, Bug, Calendar, Coins, Award } from 'lucide-react';
import { formatRupiah } from '../../data/gameData';
import { sound } from '../../utils/sound';

export default function EndingScreen({
  endingType, // 'good' | 'bad'
  badReason,
  playerName,
  stats,
  onRestart,
}) {
  const isGood = endingType === 'good';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-md">
      <div
        className={`w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-3xl border shadow-2xl p-5 sm:p-8 text-white ${
          isGood
            ? 'bg-gradient-to-b from-slate-900 to-indigo-950/95 border-amber-400/50'
            : 'bg-gradient-to-b from-slate-900 to-rose-950/95 border-rose-500/50'
        }`}
      >
        <div className="flex flex-col items-center text-center">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-xl ${
              isGood
                ? 'bg-amber-400/20 border border-amber-300 text-amber-300'
                : 'bg-rose-500/20 border border-rose-400 text-rose-300'
            }`}
          >
            {isGood ? <Trophy className="w-9 h-9" /> : <AlertOctagon className="w-9 h-9" />}
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2 ${
              isGood ? 'bg-amber-400/20 text-amber-300' : 'bg-rose-500/20 text-rose-300'
            }`}
          >
            {isGood ? 'Good Ending — Career Victory!' : 'Bad Ending — Evaluasi HR'}
          </span>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            {isGood ? 'Selamat, CTO Baru!' : 'Probation Gagal / Dipecat'}
          </h2>

          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            {isGood
              ? `Luar biasa, ${playerName}! Dedikasi, kecepatan debugging, dan kepemimpinanmu membawa perusahaan melesat. Pak Boss resmi mempromosikanmu sebagai Lead Dev / CTO!`
              : badReason ||
                `Sayang sekali ${playerName}, performa selama masa kerja belum memenuhi standar perusahaan.`}
          </p>
        </div>

        {/* Career Stats */}
        <div className="grid grid-cols-2 gap-3 my-6">
          <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-white/10">
            <div className="text-[11px] text-slate-400 flex items-center gap-1 mb-1">
              <Award className="w-3.5 h-3.5 text-sky-400" /> Jabatan Akhir
            </div>
            <div className="font-extrabold text-sm sm:text-base text-white">
              {isGood ? 'Lead Dev / CTO' : stats.finalRank}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-white/10">
            <div className="text-[11px] text-slate-400 flex items-center gap-1 mb-1">
              <Coins className="w-3.5 h-3.5 text-emerald-400" /> Total Penghasilan
            </div>
            <div className="font-extrabold text-sm sm:text-base text-emerald-300">
              {formatRupiah(stats.money)}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-white/10">
            <div className="text-[11px] text-slate-400 flex items-center gap-1 mb-1">
              <Bug className="w-3.5 h-3.5 text-amber-400" /> Task & Bug Selesai
            </div>
            <div className="font-extrabold text-sm sm:text-base text-white">
              {stats.tasksCompleted} Task
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-white/10">
            <div className="text-[11px] text-slate-400 flex items-center gap-1 mb-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" /> Durasi Kerja
            </div>
            <div className="font-extrabold text-sm sm:text-base text-white">
              {stats.days} Hari
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            sound.click();
            onRestart();
          }}
          className={`w-full py-3.5 rounded-2xl font-extrabold text-base flex items-center justify-center gap-2 shadow-xl transition cursor-pointer ${
            isGood
              ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:brightness-110'
              : 'bg-gradient-to-r from-rose-500 to-indigo-500 text-white hover:brightness-110'
          }`}
        >
          <RotateCcw className="w-5 h-5" />
          {isGood ? 'Main Lagi' : 'Coba Lagi'}
        </button>
      </div>
    </div>
  );
}
