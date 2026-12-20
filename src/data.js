// Unique projects merged from every CV version.
export const projects = [
  { id: 'safeyes', name: 'SAFEYES', date: 'Sep 2026', tag: 'SIH 2026',
    summary: 'Vendor-agnostic surveillance forensic platform that extracts tamper-proof, court-admissible evidence from raw CCTV disk images.',
    points: ['10-stage forensic engine supporting 8 OEM formats, with streaming triple-hashing (MD5, SHA-256, BLAKE3) at 200 MB/s and a 4-tier video carving ladder.',
      'Append-only custody journal signed with Ed25519 that detects byte-level tampering and auto-generates Section 65B court reports.',
      '320+ FPS CPU motion indexing, governed YOLO ONNX triage, and CLAHE OCR with median baseline alignment to kill false timestamp-drift alarms.'],
    tech: ['Python', 'FastAPI', 'React 19', 'Vite', 'Tailwind', 'OpenCV', 'YOLO ONNX', 'FFmpeg', 'SQLite', 'Ed25519', 'BLAKE3'],
    github: 'https://github.com/DaringDG058/SAFEYES' },
  { id: 'devsync', name: 'DevSync', date: 'Apr - May 2026', tag: 'Remote Ops',
    summary: 'Autonomous terminal wrapper that lets you monitor, interact with, and recover local processes from your phone via Telegram.',
    points: ['PTY-based Python wrapper (pty.fork, psutil, WebSockets) streaming live stdout/stderr, detecting hangs and crashes, tracking CPU/RAM, sending PNG snapshots.',
      'Node.js WebSocket + Telegram gateway: answer [y/N] prompts, inspect directories, inject shell commands remotely.',
      'Groq (Llama 3) reasoning with SOUL.md repo rules and isolated Ghost Shell shadow tests that verify crash fixes before applying them.'],
    tech: ['Python', 'Node.js', 'WebSockets', 'Groq API', 'Telegram Bot API', 'psutil', 'Pillow', 'Docker'],
    github: 'https://github.com/gsvenkatsai/DevSync' },
  { id: 'fleet-force', name: 'Fleet Force Logistics', date: 'May 2026', tag: 'Full-Stack',
    summary: 'Logistics command dashboard modelling freight operations across 6 industrial transit hubs, built on Oracle Database.',
    points: ['Normalized enterprise schema of 30+ tables across 7 clusters with strict foreign keys, triggers and SQL optimizations.',
      'Asynchronous 1:20 simulation engine streaming live GPS for 19+ vehicles along highway waypoints to Leaflet.js over WebSockets.',
      'oracledb Thin Mode connection pooling and an admin query terminal with application-level DDL firewalls.'],
    tech: ['Node.js', 'Express', 'Oracle DB', 'WebSockets', 'Leaflet.js', 'JavaScript', 'HTML5', 'CSS3'],
    github: 'https://github.com/DaringDG058/Fleet_Force-Vanilla' },
  { id: 'ise-analytics', name: 'MSRIT ISE Analytics Portal', date: 'Mar 2026', tag: 'Live',
    summary: 'Department analytics dashboard tracking student academic performance across semesters.',
    points: ['Multi-source ETL pipeline (Python, BeautifulSoup4, pdfplumber) using authenticated exam sessions and archival KCET data.',
      'Async FastAPI backend on Neon Serverless PostgreSQL computing true grade medians in SQL via PERCENTILE_CONT.',
      'Vercel Edge frontend with Chart.js views for section comparisons, grade tiers and faculty correlations.'],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Pandas', 'pdfplumber', 'Chart.js', 'Vercel'],
    github: 'https://github.com/DaringDG058/ISE-SCRAPER', live: 'https://ise.dushyanthgowda.com' },
  { id: 'portal-pro', name: 'MSRIT Portal Pro', date: 'Feb 2026', tag: 'Extension',
    summary: 'Manifest V3 Chrome extension automating login, session handling and attendance monitoring.',
    points: ['Fixed legacy form sync failures by dispatching synthetic bubbling input/change DOM events.',
      'Deficit/surplus engine that injects live bunk limits and recovery targets for 75% and 85% thresholds.',
      'Credential isolation via chrome.storage.local plus automatic announcement-modal dismissal.'],
    tech: ['JavaScript', 'Chrome Extension API (MV3)', 'DOM APIs', 'HTML5', 'CSS3'],
    github: 'https://github.com/DaringDG058/MSRIT-AUTO-LOGIN---V2' },
  { id: 'study-buddy', name: 'Study Buddy', date: 'May 2025', tag: 'Mobile',
    summary: 'Cross-platform mobile app streamlining daily academic productivity.',
    points: ['Core modules in Flutter and Dart following OOP design patterns.',
      'Portal navigation, local ID vaulting and customizable study timers.'],
    tech: ['Flutter', 'Dart', 'OOP'],
    github: 'https://github.com/DaringDG058/Study-Buddy' },
];

export const skills = {
  Languages: ['Java', 'JavaScript', 'Python', 'SQL', 'C/C++', 'Dart', 'HTML5', 'CSS3'],
  'Frameworks & Web': ['React 19', 'Node.js', 'Express', 'FastAPI', 'Flask', 'Flutter', 'Vite', 'Tailwind', 'WebSockets', 'Chart.js', 'Leaflet.js'],
  'Data & Core': ['Oracle DB', 'PostgreSQL', 'SQLite', 'DSA', 'OOP', 'Schema Design', 'Query Optimization', 'Ed25519', 'BLAKE3'],
  'Tools & QA': ['Git/GitHub', 'Playwright', 'Selenium', 'Postman', 'DevTools', 'OpenCV', 'FFmpeg', 'Pandas', 'Bash'],
  Emerging: ['Computer Vision (YOLO)', 'GenAI & Prompting', 'Distributed Systems', 'System Architecture'],
};

export const education = [
  { school: 'M S Ramaiah Institute of Technology', what: 'BE, Information Science Engineering', when: '2024 - 2028', note: 'CGPA 9.30 / 10' },
  { school: 'Masters PU College, Hassan', what: 'Pre-University (Science)', when: '2022 - 2024', note: '12th: 96.16% | 11th: 97.16%' },
  { school: 'United High School, Hassan', what: '10th Standard', when: '2021 - 2022', note: '99.2%' },
];

export const certs = [
  { name: 'Java NPTEL Online Course', note: 'Scored 93%', href: 'https://drive.google.com/file/d/10tHGD11neiIpi3jw7GLWL8xzyIGwwdR9/view?usp=sharing' },
  { name: 'Samsung Prism Hackathon', note: 'Shortlisted and participated', href: 'https://drive.google.com/file/d/11aDKTjXQsMP8J5bxuPoegKZ19bsCNz_I/view?usp=sharing' },
];

export const extras = [
  'Leadership: digital and portal operations for Hasanamba Lions Club.',
  'Community: maintain the academic resource repository for MSRIT ISE.',
  'Interests: long-distance cycling, custom PC builds, hardware assembly.',
];

// Draft blurbs - edit these to match your real opinions.
export const games = [
  { id: 'gta6', title: 'GTA VI', img: 'gta6', tag: 'Vice City', blurb: 'The neon sunset on this desktop is basically a love letter to it. Waiting on the map, the radio and the chaos.' },
  { id: 'gta5', title: 'GTA V', img: 'gta5', tag: 'Open world', blurb: 'Three protagonists, a giant sandbox and heists I replayed far too often. Still my benchmark for open worlds.' },
  { id: 'ets2', title: 'Euro Truck Simulator 2', img: 'ets2', tag: 'Chill mode', blurb: 'Night drives across Europe with a trailer in tow. It is the calm version of what I modelled in Fleet Force Logistics.' },
  { id: 'mw2', title: 'Call of Duty: MW II', img: 'mw2', tag: 'Shooter', blurb: 'Tense, fast and cinematic. Ghost\'s mask says it all, and the campaign set pieces hit hard.' },
  { id: 'hogwarts', title: 'Hogwarts Legacy', img: 'hogwarts', tag: 'Comfort', blurb: 'Exploring the castle after dark, learning spells, hunting secrets. Pure comfort gaming.' },
  { id: 'forza6', title: 'Forza Horizon 6', img: 'forza6', tag: 'Racing', blurb: 'Drifting through Japan under cherry blossoms. Open-road racing at its prettiest.' },
  { id: 'cyberpunk', title: 'Cyberpunk 2077', img: 'cyberpunk', tag: 'Night City', blurb: 'The other half of this site\'s look: neon, chrome and a story that stuck with me.' },
  { id: 'wukong', title: 'Black Myth: Wukong', img: 'wukong', tag: 'Action RPG', blurb: 'Brutal bosses and armour design that looks unreal. Every win felt earned.' },
  { id: 'eldenring', title: 'Elden Ring', img: 'eldenring', tag: 'Souls', blurb: 'Lonely, huge, punishing and worth every single death.' },
];
