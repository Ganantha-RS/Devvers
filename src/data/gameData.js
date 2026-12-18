// Game configuration, levels, office layout/colliders, tasks, and mini-game puzzles

export const SHIRT_COLORS = [
  { id: 'indigo', label: 'Tech Indigo', hex: '#4f46e5' },
  { id: 'emerald', label: 'Dev Emerald', hex: '#10b981' },
  { id: 'rose', label: 'Startup Rose', hex: '#f43f5e' },
  { id: 'amber', label: 'Coffee Amber', hex: '#f59e0b' },
  { id: 'cyan', label: 'Cloud Cyan', hex: '#06b6d4' },
  { id: 'violet', label: 'AI Violet', hex: '#8b5cf6' },
];

export const CAREER_LEVELS = [
  {
    level: 1,
    rank: 'Intern',
    roleTitle: 'Intern Programmer',
    requiredTasks: 3,
    xpTarget: 100,
    baseSalary: 1500000,
    bonusPerTask: 250000,
    badgeColor: '#38bdf8',
  },
  {
    level: 2,
    rank: 'Junior',
    roleTitle: 'Junior Developer',
    requiredTasks: 3,
    xpTarget: 250,
    baseSalary: 6500000,
    bonusPerTask: 600000,
    badgeColor: '#34d399',
  },
  {
    level: 3,
    rank: 'Senior',
    roleTitle: 'Senior Developer',
    requiredTasks: 3,
    xpTarget: 450,
    baseSalary: 15000000,
    bonusPerTask: 1500000,
    badgeColor: '#fbbf24',
  },
];

export const MAX_DAYS = 12;
export const MAX_STRIKES = 3;
export const ENERGY_COST_PER_TASK = 25;
export const COFFEE_ENERGY_RESTORE = 45;

// Office world boundaries & collision boxes (axis-aligned bounding boxes in X/Z)
export const OFFICE_BOUNDS = {
  minX: -11.3,
  maxX: 11.3,
  minZ: -9.3,
  maxZ: 9.3,
};

export const OFFICE_COLLIDERS = [
  // Player workstation desk + chair area
  { id: 'player-desk', minX: -7.3, maxX: -3.7, minZ: -5.2, maxZ: -3.1 },
  // Second coworker desk next to player
  { id: 'coworker-desk', minX: -7.3, maxX: -3.7, minZ: -1.6, maxZ: 0.2 },
  // Mentor whiteboard
  { id: 'whiteboard', minX: -9.4, maxX: -6.8, minZ: 4.8, maxZ: 5.8 },
  // Mentor bookshelf
  { id: 'mentor-bookshelf', minX: -11.4, maxX: -10.3, minZ: 3.4, maxZ: 6.2 },
  // Lounge sofa in mentor area
  { id: 'lounge-sofa', minX: -3.6, maxX: -0.6, minZ: 5.8, maxZ: 7.7 },
  // Lounge coffee table
  { id: 'lounge-table', minX: -3.1, maxX: -1.1, minZ: 3.8, maxZ: 5.1 },
  // Boss room partition walls (leaving wide doorway between z = -3.8 and z = -1.0)
  { id: 'boss-wall-left-top', minX: 1.7, maxX: 2.3, minZ: -9.8, maxZ: -4.2 },
  { id: 'boss-wall-left-bot', minX: 1.7, maxX: 2.3, minZ: -1.0, maxZ: -0.2 },
  { id: 'boss-wall-front', minX: 2.0, maxX: 11.8, minZ: -0.6, maxZ: 0.0 },
  // Boss desk
  { id: 'boss-desk', minX: 5.3, maxX: 8.9, minZ: -6.4, maxZ: -4.4 },
  // Boss trophy shelf
  { id: 'boss-shelf', minX: 9.8, maxX: 11.4, minZ: -7.5, maxZ: -4.2 },
  // Pantry counter & coffee station
  { id: 'pantry-counter', minX: 4.8, maxX: 10.6, minZ: 5.8, maxZ: 8.1 },
  // Pantry water dispenser
  { id: 'pantry-water', minX: 10.6, maxX: 11.5, minZ: 3.8, maxZ: 4.9 },
  // Pantry round table
  { id: 'pantry-table', minX: 4.2, maxX: 6.2, minZ: 2.4, maxZ: 4.2 },
  // Server racks (top-left corner)
  { id: 'server-racks', minX: -11.3, maxX: -8.3, minZ: -9.3, maxZ: -7.1 },
  // Corner plants
  { id: 'plant-1', minX: -11.3, maxX: -9.9, minZ: 7.7, maxZ: 9.2 },
  { id: 'plant-2', minX: 9.8, maxX: 11.3, minZ: -9.2, maxZ: -7.7 },
];

export const INTERACTABLES = [
  {
    id: 'mentor',
    label: 'Mas Budi (Mentor)',
    prompt: '[E] Bicara dengan Mas Budi',
    position: [-5.2, 0, 3.0],
    radius: 2.5,
  },
  {
    id: 'boss',
    label: 'Pak Boss',
    prompt: '[E] Bicara dengan Pak Boss',
    position: [5.4, 0, -3.5],
    radius: 2.7,
  },
  {
    id: 'pc',
    label: 'PC Kerja Kamu',
    prompt: '[E] Duduk & Kerjakan Task',
    position: [-5.5, 0, -2.5],
    radius: 2.4,
  },
  {
    id: 'coffee',
    label: 'Mesin Kopi Pantry',
    prompt: '[E] Minum Kopi (+45 Energi)',
    position: [7.2, 0, 5.0],
    radius: 2.5,
  },
];

// Bug Hunter Puzzles
export const BUG_HUNTER_PUZZLES = [
  {
    id: 'bh-1',
    level: 1,
    title: 'Fix Greeting Function',
    description: 'User profile gagal menampilkan nama karena ada kesalahan sintaks/variabel.',
    timeLimit: 30,
    lines: [
      'function greetIntern(userName) {',
      '  const greeting = "Halo, " + username;',
      '  return greeting.toUpperCase();',
      '}',
    ],
    bugLineIndex: 1,
    options: [
      'const greeting = "Halo, " + userName;',
      'const greeting = "Halo, " + UserName;',
      'let greeting == "Halo, " + username;',
    ],
    correctOption: 0,
    explanation: 'JavaScript bersifat case-sensitive: parameter-nya adalah `userName`, bukan `username`.',
  },
  {
    id: 'bh-2',
    level: 1,
    title: 'Loop Sum Bug',
    description: 'Total harga keranjang belanja selalu menghasilkan NaN atau off-by-one.',
    timeLimit: 30,
    lines: [
      'function calcTotal(prices) {',
      '  let total = 0;',
      '  for (let i = 0; i <= prices.length; i++) {',
      '    total += prices[i];',
      '  }',
      '  return total;',
      '}',
    ],
    bugLineIndex: 2,
    options: [
      'for (let i = 0; i < prices.length; i++) {',
      'for (let i = 1; i <= prices.length; i++) {',
      'for (let i = 0; i < prices.size; i++) {',
    ],
    correctOption: 0,
    explanation: 'Gunakan `< prices.length` agar tidak mengakses indeks undefined di akhir array.',
  },
  {
    id: 'bh-3',
    level: 2,
    title: 'Async API Fetch',
    description: 'Data user muncul sebagai [object Promise] di dashboard!',
    timeLimit: 30,
    lines: [
      'async function getUserProfile(id) {',
      '  const res = await fetch(`/api/users/${id}`);',
      '  const data = res.json();',
      '  return data.name;',
      '}',
    ],
    bugLineIndex: 2,
    options: [
      'const data = await res.json();',
      'const data = JSON.parse(res);',
      'const data = return res.json();',
    ],
    correctOption: 0,
    explanation: '`res.json()` mengembalikan Promise sehingga harus ditunggu dengan `await`.',
  },
  {
    id: 'bh-4',
    level: 2,
    title: 'React State Mutation',
    description: 'Daftar task di React tidak mau re-render saat item baru ditambahkan.',
    timeLimit: 32,
    lines: [
      'function addTask(tasks, setTasks, newTask) {',
      '  tasks.push(newTask);',
      '  setTasks(tasks);',
      '}',
    ],
    bugLineIndex: 1,
    options: [
      'const updated = [...tasks, newTask];',
      'tasks.unshift(newTask);',
      'delete tasks[0];',
    ],
    correctOption: 0,
    explanation: 'React butuh referensi array baru (`[...tasks, newTask]`) agar mendeteksi perubahan state.',
  },
  {
    id: 'bh-5',
    level: 3,
    title: 'Auth Token Guard',
    description: 'Celah keamanan kritis! Endpoint admin bisa diakses tanpa token valid.',
    timeLimit: 28,
    lines: [
      'function checkAdmin(req) {',
      '  if (req.role = "admin") {',
      '    return true;',
      '  }',
      '  return false;',
      '}',
    ],
    bugLineIndex: 1,
    options: [
      'if (req.role === "admin") {',
      'if (req.role != "admin") {',
      'if (req.role => "admin") {',
    ],
    correctOption: 0,
    explanation: 'Operator `=` adalah assignment, bukan perbandingan! Gunakan `===` untuk validasi.',
  },
  {
    id: 'bh-6',
    level: 3,
    title: 'Memory Leak Interval',
    description: 'Aplikasi lambat karena timer terus menumpuk setiap komponen unmount.',
    timeLimit: 30,
    lines: [
      'useEffect(() => {',
      '  const id = setInterval(pollServer, 5000);',
      '  return () => setInterval(pollServer, 5000);',
      '}, []);',
    ],
    bugLineIndex: 2,
    options: [
      'return () => clearInterval(id);',
      'return () => clearTimeout(pollServer);',
      'return id;',
    ],
    correctOption: 0,
    explanation: 'Cleanup function di `useEffect` harus memanggil `clearInterval(id)` untuk mencegah memory leak.',
  },
];

// Logic Builder Puzzles (arrange blocks in correct sequence)
export const LOGIC_BUILDER_PUZZLES = [
  {
    id: 'lb-1',
    level: 1,
    title: 'Alur Login User',
    description: 'Susun urutan algoritma login yang aman dari awal hingga berhasil masuk.',
    timeLimit: 35,
    correctOrder: [
      '1. Terima input email & password dari form',
      '2. Validasi format input tidak kosong',
      '3. Cocokkan hash password dengan database',
      '4. Buat session token & arahkan ke Dashboard',
    ],
  },
  {
    id: 'lb-2',
    level: 2,
    title: 'Caching API Endpoint',
    description: 'Susun logika Redis cache agar query database lebih cepat & hemat biaya server.',
    timeLimit: 35,
    correctOrder: [
      '1. Cek apakah data tersedia di Redis Cache',
      '2. Jika Cache Hit, langsung kembalikan data',
      '3. Jika Cache Miss, ambil data dari Database',
      '4. Simpan hasil query ke Cache lalu kirim response',
    ],
  },
  {
    id: 'lb-3',
    level: 2,
    title: 'Checkout Pembayaran',
    description: 'Susun alur transaksi e-commerce agar stok barang dan pembayaran sinkron.',
    timeLimit: 38,
    correctOrder: [
      '1. Verifikasi stok item di keranjang belanja',
      '2. Kunci sementara stok & hitung total tagihan',
      '3. Proses pembayaran melalui Payment Gateway',
      '4. Kurangi stok permanen & kirim struk email',
    ],
  },
  {
    id: 'lb-4',
    level: 3,
    title: 'Zero-Downtime CI/CD Deploy',
    description: 'Susun pipeline deployment produksi agar user tidak mengalami error saat rilis.',
    timeLimit: 35,
    correctOrder: [
      '1. Jalankan automated unit & integration tests',
      '2. Build container image & push ke registry',
      '3. Jalankan container baru & cek health-check',
      '4. Arahkan traffic Load Balancer ke versi baru',
    ],
  },
];

// Server Emergency Typing Puzzles
export const SERVER_EMERGENCY_PUZZLES = [
  {
    id: 'se-1',
    level: 2,
    title: 'Database Connection Pool Penuh!',
    description: 'Ketik perintah darurat ini untuk me-restart service dan membersihkan cache!',
    timeLimit: 28,
    commands: ['git status', 'npm run build', 'pm2 restart api'],
  },
  {
    id: 'se-2',
    level: 3,
    title: 'ALERT: Production Server Down!',
    description: 'CPU mencapai 99%! Ketik perintah terminal secepatnya untuk rollback & pulihkan node!',
    timeLimit: 30,
    commands: ['docker ps', 'git revert HEAD', 'kubectl rollout undo', 'fix --all'],
  },
  {
    id: 'se-3',
    level: 3,
    title: 'DDoS Mitigation & SSL Renewal',
    description: 'Traffic melonjak drastis! Aktifkan firewall rate-limit dan reload nginx!',
    timeLimit: 30,
    commands: ['ufw enable', 'nginx -t', 'systemctl reload nginx', 'git push origin main'],
  },
];

// Helper to build a task queue for each career level
export function createTasksForLevel(level) {
  if (level === 1) {
    return [
      {
        id: 't-l1-1',
        type: 'bug_hunter',
        puzzleId: 'bh-1',
        title: 'Perbaiki Bug Sapaan Intern',
        tag: 'Bug Hunter',
        xpReward: 35,
        completed: false,
      },
      {
        id: 't-l1-2',
        type: 'logic_builder',
        puzzleId: 'lb-1',
        title: 'Susun Flowchart Login',
        tag: 'Logic Builder',
        xpReward: 35,
        completed: false,
      },
      {
        id: 't-l1-3',
        type: 'bug_hunter',
        puzzleId: 'bh-2',
        title: 'Fix Kalkulasi Keranjang',
        tag: 'Bug Hunter',
        xpReward: 40,
        completed: false,
      },
    ];
  }
  if (level === 2) {
    return [
      {
        id: 't-l2-1',
        type: 'bug_hunter',
        puzzleId: 'bh-3',
        title: 'Perbaiki Async Profile API',
        tag: 'Bug Hunter',
        xpReward: 50,
        completed: false,
      },
      {
        id: 't-l2-2',
        type: 'logic_builder',
        puzzleId: 'lb-2',
        title: 'Rancang Strategi Redis Cache',
        tag: 'Logic Builder',
        xpReward: 50,
        completed: false,
      },
      {
        id: 't-l2-3',
        type: 'server_emergency',
        puzzleId: 'se-1',
        title: 'Atasi DB Connection Spike',
        tag: 'Server Emergency',
        xpReward: 60,
        completed: false,
      },
    ];
  }
  return [
    {
      id: 't-l3-1',
      type: 'bug_hunter',
      puzzleId: 'bh-5',
      title: 'Tutup Celah Auth Admin',
      tag: 'Bug Hunter',
      xpReward: 65,
      completed: false,
    },
    {
      id: 't-l3-2',
      type: 'logic_builder',
      puzzleId: 'lb-4',
      title: 'Arsitektur CI/CD Pipeline',
      tag: 'Logic Builder',
      xpReward: 65,
      completed: false,
    },
    {
      id: 't-l3-3',
      type: 'server_emergency',
      puzzleId: 'se-2',
      title: 'DARURAT: Production Server Down!',
      tag: 'Server Emergency',
      xpReward: 80,
      completed: false,
      isUrgent: true,
    },
  ];
}

export function formatRupiah(amount) {
  return 'Rp ' + amount.toLocaleString('id-ID');
}
