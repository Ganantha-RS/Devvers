import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Bug,
  GitBranch,
  Terminal,
  CheckCircle2,
  Clock,
  Zap,
  Play,
  RotateCcw,
  AlertOctagon,
  Laptop,
  Coffee,
} from 'lucide-react';
import {
  BUG_HUNTER_PUZZLES,
  LOGIC_BUILDER_PUZZLES,
  SERVER_EMERGENCY_PUZZLES,
  ENERGY_COST_PER_TASK,
  CAREER_LEVELS,
} from '../../data/gameData';
import { sound } from '../../utils/sound';

// === 1. BUG HUNTER MINI-GAME ===
function BugHunterGame({ puzzle, onFinish }) {
  const [selectedLine, setSelectedLine] = useState(null);
  const [timeLeft, setTimeLeft] = useState(puzzle.timeLimit);
  const [feedback, setFeedback] = useState(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          if (!finishedRef.current) {
            finishedRef.current = true;
            sound.taskFail();
            onFinish(false, 'Waktu habis sebelum bug diperbaiki!');
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onFinish]);

  const handleLineClick = (idx) => {
    if (finishedRef.current) return;
    sound.click();
    if (idx === puzzle.bugLineIndex) {
      setSelectedLine(idx);
      setFeedback(null);
    } else {
      setFeedback('Baris ini terlihat aman! Cari baris lain yang punya bug.');
      sound.taskFail();
    }
  };

  const handleOptionPick = (optIdx) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (optIdx === puzzle.correctOption) {
      sound.taskSuccess();
      onFinish(true, `Bug berhasil diperbaiki! ${puzzle.explanation}`);
    } else {
      sound.taskFail();
      onFinish(false, `Perbaikan kurang tepat! ${puzzle.explanation}`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
            <Bug className="w-4 h-4" /> Bug Hunter
          </span>
          <h3 className="text-lg font-extrabold text-white mt-0.5">{puzzle.title}</h3>
        </div>
        <div
          className={`px-3 py-1.5 rounded-xl font-mono font-bold text-sm flex items-center gap-1.5 ${
            timeLeft <= 8 ? 'bg-rose-500/20 text-rose-300 animate-pulse' : 'bg-slate-800 text-sky-300'
          }`}
        >
          <Clock className="w-4 h-4" /> {timeLeft}s
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-300">{puzzle.description}</p>

      <div className="rounded-2xl bg-slate-950 border border-slate-700/80 p-3 sm:p-4 font-mono text-xs sm:text-sm space-y-1">
        <div className="text-[11px] text-slate-500 mb-2">
          Langkah 1: Klik baris kode yang mengandung error/bug
        </div>
        {puzzle.lines.map((line, idx) => {
          const isPicked = selectedLine === idx;
          return (
            <button
              key={idx}
              onClick={() => handleLineClick(idx)}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-3 transition cursor-pointer ${
                isPicked
                  ? 'bg-amber-500/25 border border-amber-400 text-amber-200'
                  : 'hover:bg-slate-800/80 text-slate-200 border border-transparent'
              }`}
            >
              <span className="text-slate-500 w-5 select-none">{idx + 1}</span>
              <code className="whitespace-pre-wrap break-all">{line}</code>
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold">
          {feedback}
        </div>
      )}

      {selectedLine !== null && (
        <div className="space-y-2 animate-fadeIn">
          <div className="text-xs font-bold text-emerald-300">
            Langkah 2: Pilih perbaikan yang benar untuk baris {selectedLine + 1}:
          </div>
          {puzzle.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionPick(idx)}
              className="w-full text-left px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600/40 border border-slate-700 hover:border-indigo-400 font-mono text-xs sm:text-sm text-white transition cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// === 2. LOGIC BUILDER MINI-GAME ===
function LogicBuilderGame({ puzzle, onFinish }) {
  const shuffledPool = useMemo(() => {
    const arr = puzzle.correctOrder.map((text, idx) => ({ id: idx, text }));
    // Deterministic-safe shuffle ensuring it's not already solved
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.every((item, idx) => item.id === idx)) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  }, [puzzle]);

  const [pool, setPool] = useState(shuffledPool);
  const [arranged, setArranged] = useState([]);
  const [timeLeft, setTimeLeft] = useState(puzzle.timeLimit);
  const finishedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          if (!finishedRef.current) {
            finishedRef.current = true;
            sound.taskFail();
            onFinish(false, 'Waktu habis sebelum algoritma selesai disusun!');
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onFinish]);

  const addBlock = (item) => {
    sound.click();
    setPool((prev) => prev.filter((p) => p.id !== item.id));
    setArranged((prev) => [...prev, item]);
  };

  const removeBlock = (item) => {
    sound.click();
    setArranged((prev) => prev.filter((p) => p.id !== item.id));
    setPool((prev) => [...prev, item]);
  };

  const handleReset = () => {
    sound.click();
    setPool(shuffledPool);
    setArranged([]);
  };

  const handleSubmit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const isCorrect =
      arranged.length === puzzle.correctOrder.length &&
      arranged.every((item, idx) => item.id === idx);

    if (isCorrect) {
      sound.taskSuccess();
      onFinish(true, 'Flowchart algoritma berjalan mulus dan lulus unit test!');
    } else {
      sound.taskFail();
      onFinish(false, 'Urutan logika terbalik! Pipeline gagal saat dijalankan.');
    }
  };

  // Strip leading "1. " numbers so players actually read the logic!
  const cleanText = (str) => str.replace(/^\d+\.\s*/, '');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <GitBranch className="w-4 h-4" /> Logic Builder
          </span>
          <h3 className="text-lg font-extrabold text-white mt-0.5">{puzzle.title}</h3>
        </div>
        <div
          className={`px-3 py-1.5 rounded-xl font-mono font-bold text-sm flex items-center gap-1.5 ${
            timeLeft <= 8 ? 'bg-rose-500/20 text-rose-300 animate-pulse' : 'bg-slate-800 text-sky-300'
          }`}
        >
          <Clock className="w-4 h-4" /> {timeLeft}s
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-300">{puzzle.description}</p>

      {/* Target Sequence */}
      <div className="rounded-2xl bg-slate-950 border border-slate-700/80 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
          <span>Urutan Eksekusi Flowchart ({arranged.length}/{puzzle.correctOrder.length})</span>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        {arranged.length === 0 ? (
          <div className="py-5 text-center text-xs text-slate-500 border border-dashed border-slate-700 rounded-xl">
            Klik blok logika di bawah secara berurutan untuk menyusun algoritma
          </div>
        ) : (
          <div className="space-y-1.5">
            {arranged.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => removeBlock(item)}
                className="w-full text-left px-3 py-2 rounded-xl bg-indigo-500/20 border border-indigo-400/50 text-indigo-100 text-xs sm:text-sm flex items-center justify-between hover:bg-rose-500/20 hover:border-rose-400 transition cursor-pointer"
              >
                <span>
                  <strong className="text-indigo-300 mr-2">Step {idx + 1}:</strong>
                  {cleanText(item.text)}
                </span>
                <span className="text-[10px] text-slate-400">Hapus</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Available Pool */}
      {pool.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-400">Blok Logika Tersedia:</div>
          <div className="grid grid-cols-1 gap-1.5">
            {pool.map((item) => (
              <button
                key={item.id}
                onClick={() => addBlock(item)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs sm:text-sm transition cursor-pointer"
              >
                + {cleanText(item.text)}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        disabled={arranged.length !== puzzle.correctOrder.length}
        onClick={handleSubmit}
        className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 disabled:text-slate-500 font-extrabold text-sm text-slate-950 flex items-center justify-center gap-2 transition cursor-pointer disabled:cursor-not-allowed"
      >
        <Play className="w-4 h-4 fill-current" /> Jalankan & Test Algoritma
      </button>
    </div>
  );
}

// === 3. SERVER EMERGENCY TYPING MINI-GAME ===
function ServerEmergencyGame({ puzzle, onFinish }) {
  const [cmdIdx, setCmdIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState(puzzle.timeLimit);
  const finishedRef = useRef(false);
  const inputRef = useRef(null);

  const currentCmd = puzzle.commands[cmdIdx] || '';

  useEffect(() => {
    sound.alarm();
    inputRef.current?.focus();
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          if (!finishedRef.current) {
            finishedRef.current = true;
            sound.taskFail();
            onFinish(false, 'Terlambat! Server keburu crash dan menyebabkan downtime.');
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onFinish]);

  const handleChange = (e) => {
    if (finishedRef.current) return;
    const val = e.target.value;
    sound.keyTap();
    setTyped(val);

    if (val === currentCmd) {
      if (cmdIdx + 1 >= puzzle.commands.length) {
        finishedRef.current = true;
        sound.taskSuccess();
        onFinish(true, 'Semua perintah eksekusi berhasil! Server produksi kembali normal 100%!');
      } else {
        sound.interact();
        setCmdIdx((i) => i + 1);
        setTyped('');
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5 animate-pulse">
            <AlertOctagon className="w-4 h-4" /> SERVER EMERGENCY
          </span>
          <h3 className="text-lg font-extrabold text-white mt-0.5">{puzzle.title}</h3>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 font-mono font-bold text-sm flex items-center gap-1.5">
          <Clock className="w-4 h-4" /> {timeLeft}s
        </div>
      </div>

      <p className="text-xs sm:text-sm text-rose-200/90">{puzzle.description}</p>

      <div className="rounded-2xl bg-black border-2 border-rose-500/60 p-4 font-mono space-y-3 shadow-inner">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Terminal className="w-3.5 h-3.5" /> root@devlife-prod:~#
          </span>
          <span>
            Perintah {cmdIdx + 1} / {puzzle.commands.length}
          </span>
        </div>

        {/* Target Command Character Highlight */}
        <div className="p-3 rounded-xl bg-slate-900/90 text-base sm:text-xl tracking-wide font-bold">
          {currentCmd.split('').map((ch, idx) => {
            let color = 'text-slate-400';
            if (idx < typed.length) {
              color = typed[idx] === ch ? 'text-emerald-400' : 'text-rose-500 bg-rose-500/20';
            }
            return (
              <span key={idx} className={color}>
                {ch}
              </span>
            );
          })}
        </div>

        <input
          ref={inputRef}
          type="text"
          value={typed}
          onChange={handleChange}
          autoFocus
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder={`Ketik: ${currentCmd}`}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-emerald-400 focus:outline-none text-emerald-300 font-mono text-base"
        />

        <div className="text-[11px] text-slate-500">
          Tip: Ketik sama persis (huruf kecil/spasi) — otomatis lanjut saat cocok!
        </div>
      </div>
    </div>
  );
}

// === MAIN VIRTUAL OS OVERLAY ===
export default function VirtualOSModal({
  isOpen,
  onClose,
  tasks,
  energy,
  levelIndex,
  onCompleteTask,
}) {
  const [activeTask, setActiveTask] = useState(null);
  const [resultBanner, setResultBanner] = useState(null);

  if (!isOpen) return null;

  const levelInfo = CAREER_LEVELS[levelIndex] || CAREER_LEVELS[0];
  const hasEnoughEnergy = energy >= ENERGY_COST_PER_TASK;

  const startTask = (task) => {
    if (!hasEnoughEnergy) {
      sound.taskFail();
      return;
    }
    sound.click();
    setResultBanner(null);
    setActiveTask(task);
  };

  const getPuzzle = (task) => {
    if (task.type === 'bug_hunter') {
      return BUG_HUNTER_PUZZLES.find((p) => p.id === task.puzzleId) || BUG_HUNTER_PUZZLES[0];
    }
    if (task.type === 'logic_builder') {
      return LOGIC_BUILDER_PUZZLES.find((p) => p.id === task.puzzleId) || LOGIC_BUILDER_PUZZLES[0];
    }
    return SERVER_EMERGENCY_PUZZLES.find((p) => p.id === task.puzzleId) || SERVER_EMERGENCY_PUZZLES[0];
  };

  const handleMiniGameFinish = (success, message) => {
    const finishedTask = activeTask;
    setActiveTask(null);
    setResultBanner({ success, message });
    onCompleteTask(finishedTask.id, success, message);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center lg:justify-end p-2.5 sm:p-5 lg:pr-7 bg-slate-950/25 pointer-events-auto">
      <div className="w-full max-w-xl lg:max-w-[560px] max-h-[88dvh] flex flex-col rounded-3xl bg-slate-900/95 backdrop-blur-md border border-white/20 shadow-2xl overflow-hidden text-white">
        {/* Virtual OS Title Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-800/90 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 mr-1">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <Laptop className="w-4 h-4 text-sky-400" />
            <span className="font-bold text-sm tracking-wide">DevOS Workstation</span>
            <span className="hidden sm:inline text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold">
              {levelInfo.roleTitle}
            </span>
            <span className="hidden sm:inline text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-semibold animate-pulse">
              ⌨️ Mengetik
            </span>
          </div>
          <button
            onClick={() => {
              sound.click();
              setActiveTask(null);
              setResultBanner(null);
              onClose();
            }}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* OS Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {!activeTask ? (
            <>
              {/* Energy Warning Banner */}
              {!hasEnoughEnergy && (
                <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/50 flex items-center gap-3 text-amber-200 text-xs sm:text-sm">
                  <Coffee className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <strong>Energi kamu habis ({energy}%)!</strong> Tutup laptop dan pergi ke{' '}
                    <strong>Pantry</strong> untuk minum kopi (+45 Energi) sebelum mengerjakan task.
                  </div>
                </div>
              )}

              {/* Result Feedback */}
              {resultBanner && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold ${
                    resultBanner.success
                      ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                      : 'bg-rose-500/15 border-rose-400/50 text-rose-200'
                  }`}
                >
                  {resultBanner.message}
                </div>
              )}

              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-extrabold">Daftar Sprint Task Aktif</h2>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> Biaya: {ENERGY_COST_PER_TASK} Energi / Task
                </span>
              </div>

              {tasks.length === 0 ? (
                <div className="p-6 rounded-2xl bg-slate-800/60 border border-white/10 text-center text-slate-300 text-sm">
                  Belum ada task di antrean! Temui <strong>Pak Boss</strong> di ruangannya untuk mengambil tugas baru.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {tasks.map((task) => {
                    const icon =
                      task.type === 'bug_hunter' ? (
                        <Bug className="w-4 h-4 text-rose-400" />
                      ) : task.type === 'logic_builder' ? (
                        <GitBranch className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Terminal className="w-4 h-4 text-amber-400" />
                      );

                    return (
                      <div
                        key={task.id}
                        className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition ${
                          task.completed
                            ? 'bg-emerald-500/10 border-emerald-500/30 opacity-75'
                            : task.isUrgent
                            ? 'bg-rose-950/40 border-rose-500/60'
                            : 'bg-slate-800/80 border-white/10'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {icon}
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                              {task.tag}
                            </span>
                            <span className="text-[11px] font-bold text-sky-300">
                              +{task.xpReward} XP
                            </span>
                          </div>
                          <div className="font-bold text-sm sm:text-base text-white truncate">
                            {task.title}
                          </div>
                        </div>

                        {task.completed ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold shrink-0">
                            <CheckCircle2 className="w-4 h-4" /> Selesai
                          </span>
                        ) : (
                          <button
                            disabled={!hasEnoughEnergy}
                            onClick={() => startTask(task)}
                            className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold text-xs sm:text-sm shrink-0 transition cursor-pointer disabled:cursor-not-allowed"
                          >
                            Kerjakan
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div>
              {activeTask.type === 'bug_hunter' && (
                <BugHunterGame
                  puzzle={getPuzzle(activeTask)}
                  onFinish={handleMiniGameFinish}
                />
              )}
              {activeTask.type === 'logic_builder' && (
                <LogicBuilderGame
                  puzzle={getPuzzle(activeTask)}
                  onFinish={handleMiniGameFinish}
                />
              )}
              {activeTask.type === 'server_emergency' && (
                <ServerEmergencyGame
                  puzzle={getPuzzle(activeTask)}
                  onFinish={handleMiniGameFinish}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
