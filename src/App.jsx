import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import OfficeScene from './components/three/OfficeScene';
import PlayerController from './components/three/PlayerController';
import StartScreen from './components/ui/StartScreen';
import GameHUD from './components/ui/GameHUD';
import DialogBox from './components/ui/DialogBox';
import VirtualOSModal from './components/ui/VirtualOSModal';
import EndingScreen from './components/ui/EndingScreen';
import {
  CAREER_LEVELS,
  COFFEE_ENERGY_RESTORE,
  ENERGY_COST_PER_TASK,
  MAX_DAYS,
  MAX_STRIKES,
  SHIRT_COLORS,
  createTasksForLevel,
  formatRupiah,
} from './data/gameData';
import { sound } from './utils/sound';

export default function App() {
  // Game phase: 'start' | 'playing' | 'ending'
  const [phase, setPhase] = useState('start');

  // Character Customization
  const [playerName, setPlayerName] = useState('Alex');
  const [shirtColor, setShirtColor] = useState(SHIRT_COLORS[0].hex);

  // Career & Stats
  const [levelIndex, setLevelIndex] = useState(0);
  const [xp, setXp] = useState(0);
  const [energy, setEnergy] = useState(100);
  const [money, setMoney] = useState(500000);
  const [day, setDay] = useState(1);
  const [strikes, setStrikes] = useState(0);
  const [tasksCompletedCount, setTasksCompletedCount] = useState(0);

  // Progression Flags
  const [talkedMentor, setTalkedMentor] = useState(false);
  const [tasksAssigned, setTasksAssigned] = useState(false);
  const [tasks, setTasks] = useState([]);

  // Ending State
  const [endingType, setEndingType] = useState('good');
  const [badReason, setBadReason] = useState('');

  // UI Overlays & Feedback
  const [dialog, setDialog] = useState(null);
  const [isPcOpen, setIsPcOpen] = useState(false);
  const [isGettingCoffee, setIsGettingCoffee] = useState(false);
  const [nearestInteractable, setNearestInteractable] = useState(null);
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState('');
  const [isMoving, setIsMoving] = useState(false);

  // Refs for 60 FPS 3D movement without React re-render overhead
  const playerPosRef = useRef({ x: -1.5, z: 1.5 });
  const playerRotRef = useRef(0);
  const joystickRef = useRef({ x: 0, y: 0 });
  const cameraYawRef = useRef(0);
  const toastTimerRef = useRef(null);
  const coffeeTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (coffeeTimerRef.current) clearTimeout(coffeeTimerRef.current);
    };
  }, []);

  const currentLevel = CAREER_LEVELS[levelIndex] || CAREER_LEVELS[0];
  const allLevelTasksDone = tasksAssigned && tasks.length > 0 && tasks.every((t) => t.completed);
  const serverAlert = useMemo(
    () => tasks.some((t) => t.type === 'server_emergency' && !t.completed),
    [tasks]
  );

  // Objective Tracker List
  const objectives = useMemo(() => {
    const completedInLevel = tasks.filter((t) => t.completed).length;
    const totalInLevel = tasks.length || currentLevel.requiredTasks;

    if (levelIndex === 0) {
      return [
        {
          text: '1. Bicara dengan Mas Budi (Mentor)',
          done: talkedMentor,
          active: !talkedMentor,
        },
        {
          text: '2. Ambil task pertama dari Pak Boss',
          done: tasksAssigned,
          active: talkedMentor && !tasksAssigned,
        },
        {
          text: `3. Kerjakan task di PC (${completedInLevel}/${totalInLevel})`,
          done: allLevelTasksDone,
          active: tasksAssigned && !allLevelTasksDone,
        },
        {
          text: '4. Lapor ke Pak Boss untuk Evaluasi',
          done: false,
          active: allLevelTasksDone,
        },
      ];
    }

    return [
      {
        text: `1. Kerjakan Sprint ${currentLevel.rank} di PC (${completedInLevel}/${totalInLevel})`,
        done: allLevelTasksDone,
        active: !allLevelTasksDone,
      },
      {
        text:
          energy <= 30
            ? '⚡ Energi rendah! Minum kopi di Pantry'
            : '2. Jaga energi dengan kopi di Pantry',
        done: energy > 30 && allLevelTasksDone,
        active: energy <= 30,
      },
      {
        text:
          levelIndex === 2
            ? '3. Lapor ke Pak Boss untuk Promosi CTO!'
            : '3. Lapor ke Pak Boss untuk Naik Jabatan',
        done: false,
        active: allLevelTasksDone,
      },
    ];
  }, [levelIndex, talkedMentor, tasksAssigned, tasks, allLevelTasksDone, currentLevel, energy]);

  const resetGameState = useCallback(() => {
    setLevelIndex(0);
    setXp(0);
    setEnergy(100);
    setMoney(500000);
    setDay(1);
    setStrikes(0);
    setTasksCompletedCount(0);
    setTalkedMentor(false);
    setTasksAssigned(false);
    setTasks([]);
    setDialog(null);
    setIsPcOpen(false);
    setIsGettingCoffee(false);
    if (coffeeTimerRef.current) clearTimeout(coffeeTimerRef.current);
    setNearestInteractable(null);
    setBadReason('');
    playerPosRef.current = { x: -1.5, z: 1.5 };
    playerRotRef.current = 0;
  }, []);

  const handleStartGame = () => {
    const cleanName = playerName.trim() || 'Alex';
    setPlayerName(cleanName);
    resetGameState();
    setPhase('playing');
    setDialog({
      speaker: 'Narator — Hari Pertama',
      role: 'DevLife Tech Onboarding',
      text: `Selamat datang di DevLife Tech, ${cleanName}! Hari ini kamu resmi bergabung sebagai Intern Programmer.\n\nLangkah pertamamu: berjalanlah ke area santai di sebelah kiri-bawah untuk menyapa Mas Budi (Mentor), lalu temui Pak Boss di ruang kaca kanan-atas!`,
    });
  };

  const handleRestart = () => {
    resetGameState();
    setPhase('start');
  };

  const triggerBadEnding = useCallback((reason) => {
    sound.gameOver();
    setIsPcOpen(false);
    setDialog(null);
    setEndingType('bad');
    setBadReason(reason);
    setPhase('ending');
  }, []);

  // Handle NPC / Object Interaction
  const handleInteract = useCallback(
    (id) => {
      if (phase !== 'playing' || dialog || isPcOpen || isGettingCoffee) return;
      sound.interact();

      if (id === 'coffee') {
        if (energy >= 100) {
          showToast('☕ Energimu sudah penuh 100%! Lanjut ngoding yuk!');
          return;
        }
        setIsGettingCoffee(true);
        showToast('☕ Menyeduh espresso...');
        sound.coffee();

        if (coffeeTimerRef.current) clearTimeout(coffeeTimerRef.current);
        coffeeTimerRef.current = setTimeout(() => {
          sound.taskSuccess();
          setEnergy((e) => Math.min(100, e + COFFEE_ENERGY_RESTORE));
          setIsGettingCoffee(false);
          showToast(`☕ Espresso mantap! Energi +${COFFEE_ENERGY_RESTORE}%`);
        }, 2300);
        return;
      }

      if (id === 'pc') {
        if (!tasksAssigned) {
          setDialog({
            speaker: 'DevOS Assistant',
            role: 'Workstation Kamu',
            text: 'Inbox sprint masih kosong! Temui Pak Boss di ruangannya (kanan atas) untuk mengambil daftar task terlebih dahulu.',
          });
          return;
        }
        setIsPcOpen(true);
        return;
      }

      if (id === 'mentor') {
        const firstTime = !talkedMentor;
        if (firstTime) setTalkedMentor(true);

        const nextHint = !tasksAssigned
          ? 'Kamu bisa langsung menuju Ruang Pak Boss lewat pintu kaca di kanan-atas untuk mengambil task pertamamu.'
          : !allLevelTasksDone
          ? 'Duduklah di depan PC Kerja kamu (meja biru kiri-atas) dan tekan [E] untuk menyelesaikan task.'
          : 'Semua task level ini beres! Segera lapor ke Pak Boss untuk evaluasi kenaikan jabatan!';

        setDialog({
          speaker: 'Mas Budi',
          role: 'Senior Mentor',
          text: firstTime
            ? `Halo ${playerName}! Senang melihatmu di hari pertama! Aku Mas Budi, mentormu di sini.\n\nTips penting: kalau energimu menipis setelah ngoding, mampir ke Pantry di kanan-bawah untuk minum kopi. Sekarang yuk temui Pak Boss untuk mengambil task pertamamu!`
            : `Semangat, ${playerName}! ${nextHint}${
                energy <= 35 ? '\n\n⚠️ Eh, wajahmu kelihatan lelah. Jangan lupa minum kopi di Pantry ya!' : ''
              }`,
          choices: [
            {
              label: 'Tips Bug Hunter & Logic',
              action: 'mentor_tip_code',
            },
            {
              label: 'Siap, terima kasih Mas Budi!',
              action: 'close',
              primary: true,
            },
          ],
        });
        return;
      }

      if (id === 'boss') {
        // Case 1: Assign initial Intern tasks
        if (!tasksAssigned) {
          const initialTasks = createTasksForLevel(1);
          setTasks(initialTasks);
          setTasksAssigned(true);
          setDialog({
            speaker: 'Pak Boss',
            role: 'VP of Engineering',
            text: `Selamat pagi, ${playerName}! Sudah kenalan dengan Mas Budi? Bagus!\n\nSebagai Intern Programmer, ini 3 task pertamamu. Kerjakan di PC kerjamu dalam batas waktu ${MAX_DAYS} hari. Jangan sampai gagal lebih dari ${MAX_STRIKES} kali ya!`,
            choices: [
              {
                label: 'Siap kerjakan sekarang, Pak!',
                action: 'close',
                primary: true,
              },
            ],
          });
          showToast('📋 3 Task Intern ditambahkan ke PC kamu!');
          return;
        }

        // Case 2: Tasks still remaining
        if (!allLevelTasksDone) {
          const remaining = tasks.filter((t) => !t.completed).length;
          setDialog({
            speaker: 'Pak Boss',
            role: 'VP of Engineering',
            text: `Bagaimana progresnya, ${playerName}? Masih ada ${remaining} task yang belum selesai di PC-mu. Fokus dan selesaikan sebelum deadline hari ke-${MAX_DAYS}!`,
          });
          return;
        }

        // Case 3: All tasks for current level completed -> Promotion!
        if (levelIndex === 0) {
          const nextLvl = CAREER_LEVELS[1];
          setDialog({
            speaker: 'Pak Boss',
            role: 'VP of Engineering',
            text: `Kerja bagus, ${playerName}! Semua task Intern kamu selesaikan dengan sangat baik.\n\nDengan ini kamu resmi diangkat menjadi karyawan tetap: ${nextLvl.roleTitle} dengan gaji awal ${formatRupiah(
              nextLvl.baseSalary
            )}! Siap menghadapi tantangan backend dan server?`,
            choices: [
              {
                label: 'Terima Promosi & Proyek Junior!',
                action: 'promote_junior',
                primary: true,
              },
            ],
          });
          return;
        }

        if (levelIndex === 1) {
          const nextLvl = CAREER_LEVELS[2];
          setDialog({
            speaker: 'Pak Boss',
            role: 'VP of Engineering',
            text: `Luar biasa, ${playerName}! Performa kamu sebagai Junior Developer melampaui ekspektasi.\n\nSaya promosikan kamu menjadi ${nextLvl.roleTitle} dengan bonus gaji ${formatRupiah(
              nextLvl.baseSalary
            )}! Hati-hati, belakangan server produksi sering tidak stabil — bersiaplah!`,
            choices: [
              {
                label: 'Terima Promosi & Proyek Senior!',
                action: 'promote_senior',
                primary: true,
              },
            ],
          });
          return;
        }

        // Level 3 completed -> Good Ending (CTO)
        sound.levelUp();
        setEndingType('good');
        setPhase('ending');
      }
    },
    [
      phase,
      dialog,
      isPcOpen,
      energy,
      tasksAssigned,
      talkedMentor,
      allLevelTasksDone,
      playerName,
      tasks,
      levelIndex,
      showToast,
    ]
  );

  const handleDialogChoice = (choice) => {
    if (choice.action === 'close') {
      setDialog(null);
      return;
    }

    if (choice.action === 'mentor_tip_code') {
      setDialog({
        speaker: 'Mas Budi',
        role: 'Senior Mentor',
        text: 'Tips Pro:\n1. Di Bug Hunter, perhatikan nama variabel (case-sensitive), operator `=` vs `===`, dan `await` pada fungsi async.\n2. Di Logic Builder, baca urutan proses dari input -> validasi -> eksekusi -> output.\n3. Di Server Emergency, ketik perintah terminal dengan tenang dan teliti!',
        choices: [{ label: 'Paham, Mas Budi!', action: 'close', primary: true }],
      });
      return;
    }

    if (choice.action === 'promote_junior') {
      sound.levelUp();
      const nextLvl = CAREER_LEVELS[1];
      setLevelIndex(1);
      setMoney((m) => m + nextLvl.baseSalary);
      setTasks(createTasksForLevel(2));
      setTasksAssigned(true);
      setDialog(null);
      showToast(`🎉 Promosi! Kamu sekarang Junior Developer (+${formatRupiah(nextLvl.baseSalary)})`);
      return;
    }

    if (choice.action === 'promote_senior') {
      sound.levelUp();
      const nextLvl = CAREER_LEVELS[2];
      setLevelIndex(2);
      setMoney((m) => m + nextLvl.baseSalary);
      setTasks(createTasksForLevel(3));
      setTasksAssigned(true);
      setDialog(null);
      showToast(`🚀 Promosi! Kamu sekarang Senior Developer! Waspada Server Down!`);
    }
  };

  // Handle Task Completion from Virtual OS
  const handleCompleteTask = (taskId, success) => {
    const taskObj = tasks.find((t) => t.id === taskId);
    if (!taskObj) return;

    const nextEnergy = Math.max(0, energy - ENERGY_COST_PER_TASK);
    const nextDay = day + 1;
    setEnergy(nextEnergy);
    setDay(nextDay);

    if (success) {
      const rewardMoney = currentLevel.bonusPerTask;
      const updatedTasks = tasks.map((t) => (t.id === taskId ? { ...t, completed: true } : t));
      setTasks(updatedTasks);
      setXp((prev) => prev + taskObj.xpReward);
      setMoney((prev) => prev + rewardMoney);
      setTasksCompletedCount((c) => c + 1);

      const allDoneNow = updatedTasks.every((t) => t.completed);
      if (allDoneNow) {
        showToast('✅ Semua task selesai! Lapor ke Pak Boss untuk evaluasi!');
      } else {
        showToast(`✨ Task selesai! +${taskObj.xpReward} XP & +${formatRupiah(rewardMoney)}`);
      }
    } else {
      const nextStrikes = strikes + 1;
      setStrikes(nextStrikes);
      showToast(`⚠️ Task gagal! Peringatan HR (${nextStrikes}/${MAX_STRIKES})`);

      if (nextStrikes >= MAX_STRIKES) {
        triggerBadEnding(
          `Kamu menerima ${MAX_STRIKES}x Peringatan HR karena terlalu sering gagal mengerjakan task.`
        );
        return;
      }
    }

    // Check deadline after updating day (only if not yet finished all Senior tasks)
    const isFinalTaskDone =
      success && levelIndex === 2 && tasks.every((t) => t.id === taskId || t.completed);
    if (nextDay > MAX_DAYS && !isFinalTaskDone) {
      triggerBadEnding(
        `Deadline proyek (${MAX_DAYS} Hari) telah terlewati sebelum kamu menyelesaikan target Senior Developer.`
      );
    }
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    sound.setMuted(next);
  };

  const controlsDisabled = phase !== 'playing' || Boolean(dialog) || isPcOpen || isGettingCoffee;

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-sky-200">
      {/* 3D World Canvas */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [12, 10, 14], fov: 50, near: 0.1, far: 120 }}
        className="w-full h-full"
      >
        <OfficeScene
          phase={phase}
          playerName={playerName}
          shirtColor={shirtColor}
          playerPosRef={playerPosRef}
          playerRotRef={playerRotRef}
          isMoving={isMoving}
          isSittingAtPc={phase === 'playing' && isPcOpen}
          isGettingCoffee={phase === 'playing' && isGettingCoffee}
          nearestInteractable={controlsDisabled ? null : nearestInteractable}
          serverAlert={serverAlert && phase === 'playing'}
          careerRank={currentLevel.rank}
        />
        <PlayerController
          phase={phase}
          controlsDisabled={controlsDisabled}
          isSittingAtPc={phase === 'playing' && isPcOpen}
          isGettingCoffee={phase === 'playing' && isGettingCoffee}
          playerPosRef={playerPosRef}
          playerRotRef={playerRotRef}
          setIsMoving={setIsMoving}
          onNearestChange={setNearestInteractable}
          onInteract={handleInteract}
          joystickRef={joystickRef}
          cameraYawRef={cameraYawRef}
        />
      </Canvas>

      {/* Start Screen */}
      {phase === 'start' && (
        <StartScreen
          playerName={playerName}
          setPlayerName={setPlayerName}
          shirtColor={shirtColor}
          setShirtColor={setShirtColor}
          onStart={handleStartGame}
        />
      )}

      {/* Active Gameplay HUD */}
      {phase === 'playing' && (
        <GameHUD
          playerName={playerName}
          levelIndex={levelIndex}
          xp={xp}
          energy={energy}
          money={money}
          day={day}
          strikes={strikes}
          objectives={objectives}
          nearestInteractable={controlsDisabled ? null : nearestInteractable}
          onInteract={handleInteract}
          muted={muted}
          onToggleMute={handleToggleMute}
          joystickRef={joystickRef}
          toast={toast}
          serverAlert={serverAlert}
        />
      )}

      {/* NPC & Narrator Dialog Box */}
      <DialogBox
        dialog={dialog}
        onClose={() => setDialog(null)}
        onChoice={handleDialogChoice}
      />

      {/* Virtual OS Laptop Modal */}
      <VirtualOSModal
        isOpen={isPcOpen}
        onClose={() => setIsPcOpen(false)}
        tasks={tasks}
        energy={energy}
        levelIndex={levelIndex}
        onCompleteTask={handleCompleteTask}
      />

      {/* Good / Bad Ending Screen */}
      {phase === 'ending' && (
        <EndingScreen
          endingType={endingType}
          badReason={badReason}
          playerName={playerName}
          stats={{
            finalRank: currentLevel.roleTitle,
            money,
            tasksCompleted: tasksCompletedCount,
            days: Math.min(day, MAX_DAYS),
          }}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
