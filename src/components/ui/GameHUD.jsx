import React, { useEffect, useRef, useState } from 'react';
import {
  Zap,
  Coins,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Circle,
  Volume2,
  VolumeX,
  Gamepad2,
  Briefcase,
  Hand,
} from 'lucide-react';
import { CAREER_LEVELS, MAX_DAYS, MAX_STRIKES, INTERACTABLES, formatRupiah } from '../../data/gameData';
import { sound } from '../../utils/sound';

function VirtualJoystick({ joystickRef }) {
  const baseRef = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const activePointer = useRef(null);
  const maxDist = 38;

  const updateStick = (clientX, clientY) => {
    if (!baseRef.current) return;
    const rect = baseRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxDist) {
      dx = (dx / dist) * maxDist;
      dy = (dy / dist) * maxDist;
    }
    setKnob({ x: dx, y: dy });
    joystickRef.current = { x: dx / maxDist, y: dy / maxDist };
  };

  const resetStick = () => {
    activePointer.current = null;
    setKnob({ x: 0, y: 0 });
    joystickRef.current = { x: 0, y: 0 };
  };

  useEffect(() => {
    window.addEventListener('blur', resetStick);
    return () => {
      window.removeEventListener('blur', resetStick);
      joystickRef.current = { x: 0, y: 0 };
    };
  }, [joystickRef]);

  return (
    <div
      ref={baseRef}
      onPointerDown={(e) => {
        e.stopPropagation();
        activePointer.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateStick(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (activePointer.current === e.pointerId) {
          e.stopPropagation();
          updateStick(e.clientX, e.clientY);
        }
      }}
      onPointerUp={(e) => {
        if (activePointer.current === e.pointerId) {
          e.stopPropagation();
          resetStick();
        }
      }}
      onPointerCancel={resetStick}
      onLostPointerCapture={resetStick}
      className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-900/60 border-2 border-white/25 backdrop-blur-md flex items-center justify-center touch-none select-none shadow-xl"
    >
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/85 shadow-lg border-2 border-sky-400 pointer-events-none transition-transform duration-75"
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
      />
    </div>
  );
}

export default function GameHUD({
  playerName,
  levelIndex,
  xp,
  energy,
  money,
  day,
  strikes,
  objectives,
  nearestInteractable,
  onInteract,
  muted,
  onToggleMute,
  joystickRef,
  toast,
  serverAlert,
}) {
  const [showMobileControls, setShowMobileControls] = useState(() => {
    if (typeof window === 'undefined') return false;
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 820;
  });
  const [mobileObjExpanded, setMobileObjExpanded] = useState(false);

  const levelInfo = CAREER_LEVELS[levelIndex] || CAREER_LEVELS[0];
  const xpPct = Math.min(100, Math.round((xp / levelInfo.xpTarget) * 100));
  const energyPct = Math.max(0, Math.min(100, energy));

  const interactObj = INTERACTABLES.find((i) => i.id === nearestInteractable);
  const activeObjective = objectives.find((o) => o.active) || objectives[objectives.length - 1];

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-2.5 sm:p-4">
      {/* Top Row: Player Stats (Left) + Toast (Center) + Objective Tracker (Right) */}
      <div className="flex items-start justify-between gap-2">
        {/* Top-Left: Stats Card */}
        <div className="pointer-events-auto flex-1 min-w-0 max-w-[54%] sm:flex-none sm:w-72 rounded-2xl bg-slate-900/85 border border-white/15 backdrop-blur-md p-2.5 sm:p-3.5 shadow-xl text-white">
          <div className="flex items-center justify-between gap-1.5 mb-1.5 sm:mb-2">
            <div className="min-w-0">
              <div className="font-extrabold text-xs sm:text-base truncate">{playerName}</div>
              <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-sky-300 truncate">
                <Briefcase className="w-3 h-3 shrink-0" />
                <span className="truncate">{levelInfo.roleTitle}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setShowMobileControls((v) => !v)}
                title="Toggle Kontrol Layar Sentuh"
                className={`p-1 sm:p-1.5 rounded-lg border transition cursor-pointer ${
                  showMobileControls
                    ? 'bg-sky-500/30 border-sky-400 text-sky-200'
                    : 'bg-slate-800/80 border-white/10 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Gamepad2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                onClick={onToggleMute}
                title={muted ? 'Aktifkan Suara' : 'Matikan Suara'}
                className="p-1 sm:p-1.5 rounded-lg bg-slate-800/80 border border-white/10 text-slate-300 hover:bg-slate-700 transition cursor-pointer"
              >
                {muted ? (
                  <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </button>
            </div>
          </div>

          {/* XP Bar */}
          <div className="mb-1.5 sm:mb-2">
            <div className="flex justify-between text-[10px] sm:text-[11px] font-semibold text-slate-300 mb-0.5">
              <span>XP</span>
              <span>
                {xp}/{levelInfo.xpTarget}
              </span>
            </div>
            <div className="h-1.5 sm:h-2 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 transition-all duration-300"
                style={{ width: `${xpPct}%` }}
              />
            </div>
          </div>

          {/* Energy Bar */}
          <div className="mb-2">
            <div className="flex justify-between text-[10px] sm:text-[11px] font-semibold text-slate-300 mb-0.5">
              <span className="flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-400" /> Energi
              </span>
              <span className={energy <= 25 ? 'text-rose-400 font-bold animate-pulse' : ''}>
                {energyPct}%
              </span>
            </div>
            <div className="h-1.5 sm:h-2 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  energy <= 25
                    ? 'bg-rose-500'
                    : energy <= 50
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
                style={{ width: `${energyPct}%` }}
              />
            </div>
          </div>

          {/* Money, Day, Strikes */}
          <div className="grid grid-cols-3 gap-1 pt-1.5 sm:pt-2 border-t border-white/10 text-[10px] sm:text-[11px]">
            <div className="flex items-center gap-1 text-emerald-300 font-bold truncate col-span-2">
              <Coins className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="truncate">{formatRupiah(money)}</span>
            </div>
            <div className="flex items-center justify-end gap-1 text-slate-200 font-bold">
              <Calendar className="w-3 h-3 text-sky-400" />
              <span>
                H{day}/{MAX_DAYS}
              </span>
            </div>
          </div>

          {strikes > 0 && (
            <div className="mt-1.5 flex items-center gap-1 px-2 py-0.5 sm:py-1 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-200 text-[10px] sm:text-[11px] font-bold">
              <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400 shrink-0" />
              <span>
                HR: {strikes}/{MAX_STRIKES}
              </span>
            </div>
          )}
        </div>

        {/* Center Notification Toast & Server Alert */}
        <div className="hidden md:flex flex-col items-center gap-2 max-w-sm">
          {serverAlert && (
            <div className="px-4 py-2 rounded-xl bg-rose-600/95 border border-rose-300 text-white font-extrabold text-xs shadow-xl animate-pulse flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              SERVER PRODUCTION BERMASALAH! Cek PC Kerja!
            </div>
          )}
          {toast && (
            <div className="px-4 py-2 rounded-xl bg-slate-900/90 border border-sky-400/50 text-white text-xs font-bold shadow-xl backdrop-blur-md">
              {toast}
            </div>
          )}
        </div>

        {/* Top-Right: Objective Tracker (Collapsible on narrow mobile screens) */}
        <div className="pointer-events-auto w-[44%] max-w-[170px] sm:max-w-none sm:w-64 rounded-2xl bg-slate-900/85 border border-white/15 backdrop-blur-md p-2.5 sm:p-3.5 shadow-xl text-white">
          <button
            type="button"
            onClick={() => setMobileObjExpanded((v) => !v)}
            className="w-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-amber-300 mb-1.5 sm:mb-2 flex items-center justify-between gap-1 cursor-pointer sm:cursor-default"
          >
            <span className="truncate">🎯 Misi</span>
            <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-200 shrink-0">
              Lv.{levelInfo.level}
            </span>
          </button>

          {/* Compact active mission on mobile when collapsed */}
          {!mobileObjExpanded && activeObjective && (
            <div
              onClick={() => setMobileObjExpanded(true)}
              className="sm:hidden text-[11px] font-semibold text-white leading-snug cursor-pointer"
            >
              {activeObjective.text}
              <span className="block text-[9px] text-sky-300 mt-0.5">Tap untuk semua misi</span>
            </div>
          )}

          {/* Full list (always shown on >= sm, or when expanded on mobile) */}
          <ul className={`${mobileObjExpanded ? 'block' : 'hidden sm:block'} space-y-1.5 text-[11px] sm:text-xs`}>
            {objectives.map((obj, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-1.5 ${
                  obj.done
                    ? 'text-emerald-300/80 line-through'
                    : obj.active
                    ? 'text-white font-bold'
                    : 'text-slate-400'
                }`}
              >
                {obj.done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Circle
                    className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                      obj.active ? 'text-amber-400' : 'text-slate-500'
                    }`}
                  />
                )}
                <span className="leading-snug">{obj.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile toast banner */}
      {(toast || serverAlert) && (
        <div className="md:hidden self-center flex flex-col items-center gap-1.5 my-1 max-w-[92%]">
          {serverAlert && (
            <div className="px-3 py-1.5 rounded-xl bg-rose-600/95 text-white font-bold text-[11px] shadow animate-pulse text-center">
              🚨 SERVER DOWN! Segera cek PC!
            </div>
          )}
          {toast && (
            <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-sky-400/40 text-white text-[11px] font-bold shadow text-center">
              {toast}
            </div>
          )}
        </div>
      )}

      {/* Bottom Controls Row: Mobile Joystick + Interact Button / Desktop Hint */}
      <div className="flex items-end justify-between gap-2 sm:gap-4 pb-1 sm:pb-0">
        {showMobileControls ? (
          <div className="pointer-events-auto flex items-end gap-2">
            <VirtualJoystick joystickRef={joystickRef} />
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-3 px-3.5 py-2 rounded-xl bg-slate-900/70 border border-white/10 backdrop-blur-sm text-[11px] text-slate-300">
            <span>
              <strong className="text-white">WASD</strong> Jalan
            </span>
            <span>•</span>
            <span>
              <strong className="text-white">Drag Mouse</strong> Kamera
            </span>
            <span>•</span>
            <span>
              <strong className="text-white">E</strong> Interaksi
            </span>
          </div>
        )}

        {/* Action Button (works on both desktop click and mobile tap) */}
        <div className="pointer-events-auto flex items-center gap-2 ml-auto">
          {interactObj && (
            <button
              onClick={() => {
                sound.interact();
                onInteract(interactObj.id);
              }}
              className="flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-black text-xs sm:text-sm shadow-2xl border-2 border-white transition cursor-pointer animate-float-slow max-w-[200px] sm:max-w-none text-left"
            >
              <Hand className="w-4 h-4 shrink-0" />
              <span className="leading-tight">{interactObj.prompt}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
