import React from 'react';
import { MessageSquare, ArrowRight, UserCheck, Crown, Sparkles } from 'lucide-react';
import { sound } from '../../utils/sound';

export default function DialogBox({ dialog, onClose, onChoice }) {
  if (!dialog) return null;

  const isBoss = dialog.speaker === 'Pak Boss';
  const isMentor = dialog.speaker === 'Mas Budi';

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-2.5 sm:p-6 flex justify-center pointer-events-auto bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent">
      <div className="w-full max-w-2xl max-h-[72dvh] overflow-y-auto rounded-3xl bg-slate-900/95 border border-white/20 shadow-2xl backdrop-blur-md p-4 sm:p-6 text-white">
        {/* Speaker Badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
                isBoss
                  ? 'bg-amber-500/20 border border-amber-400/50 text-amber-300'
                  : isMentor
                  ? 'bg-sky-500/20 border border-sky-400/50 text-sky-300'
                  : 'bg-indigo-500/20 border border-indigo-400/50 text-indigo-300'
              }`}
            >
              {isBoss ? (
                <Crown className="w-5 h-5" />
              ) : isMentor ? (
                <UserCheck className="w-5 h-5" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="font-extrabold text-base leading-tight">{dialog.speaker}</div>
              <div className="text-xs font-semibold text-slate-400">{dialog.role}</div>
            </div>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" /> Dialog
          </span>
        </div>

        {/* Message */}
        <p className="text-sm sm:text-base text-slate-100 leading-relaxed whitespace-pre-line">
          {dialog.text}
        </p>

        {/* Actions / Choices */}
        <div className="mt-5 flex flex-wrap justify-end gap-2.5">
          {dialog.choices && dialog.choices.length > 0 ? (
            dialog.choices.map((choice, idx) => (
              <button
                key={idx}
                onClick={() => {
                  sound.click();
                  onChoice(choice);
                }}
                className={`w-full sm:w-auto justify-center px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition cursor-pointer ${
                  choice.primary
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 hover:brightness-110 text-white shadow-lg'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10'
                }`}
              >
                <span>{choice.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ))
          ) : (
            <button
              onClick={() => {
                sound.click();
                onClose();
              }}
              className="w-full sm:w-auto justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:brightness-110 font-bold text-sm text-white shadow-lg flex items-center gap-1.5 transition cursor-pointer"
            >
              <span>Lanjut</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
