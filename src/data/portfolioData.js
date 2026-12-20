export const HERO_LINES = [
  'ml & data systems.',
  '60 fps satellite video.',
  'rl supply chain agents.',
  'bird migration analytics.',
  'gcp cloud pipelines.',
  'visual design & ui.',
  'custom arch dotfiles.',
];

export const MARQUEE_ITEMS = [
  'PYTORCH',
  'GCP CLOUD RUN',
  'BIGQUERY',
  'RAFT OPTICAL FLOW',
  'DQN / RL',
  'ARCH LINUX',
  'DOTFILES',
  'NEEDR.A',
];

export const PROJECTS = [
  {
    id: 'satframes',
    index: '01',
    year: '2024',
    category: 'ai',
    title: 'SatFrames',
    subtitle: 'AI satellite imagery frame interpolation (ISRO Problem Statement)',
    period: 'Aug 2024 — Dec 2024',
    metric: '60 FPS · −27% error',
    stack: 'PYTHON / PYTORCH / REACT / MODIS WMS',
    tags: ['Python', 'PyTorch', 'React', 'MODIS WMS'],
    github: null,
    summary: 'Smooth satellite imagery videos generated from automated MODIS and VIIRS feeds using RAFT optical flow.',
    details: [
      'Developed an AI-driven system to generate smooth satellite imagery videos using frame interpolation techniques (ISRO’s Problem Statement).',
      'Implemented RAFT (Recurrent All-Pairs Field Transforms) for high-accuracy optical flow estimation and frame generation.',
      'Delivered smoother results with a 60 FPS frame rate — 25% higher than PWC-Net’s 45 FPS.',
      'Reduced interpolation errors by 27% compared to FlowNet2, ensuring greater accuracy in dynamic scenes.',
      'Managed Web Mapping Services (WMS) to automate the retrieval and processing of MODIS and VIIRS satellite imagery.',
    ],
  },
  {
    id: 'chain-rl',
    index: '02',
    year: '2024',
    category: 'ai',
    title: 'Chain RL',
    subtitle: 'Deep Q-Network optimizing B2B supply chain inventory & pricing',
    period: 'Jul 2024 — Nov 2024',
    metric: '−15% cost · +12% turnover',
    stack: 'PYTHON / PYTORCH / DQN',
    tags: ['Python', 'PyTorch', 'DQN'],
    github: 'https://github.com/Aad1-tya/Inventory-and-Cost-Optimization-using-Reinforcement-Learning',
    summary: 'Reinforcement Learning agent balancing holding and shortage costs via an adaptive upward reward pricing policy.',
    details: [
      'Developed a Reinforcement Learning (RL) model to optimize cost management in B2B supply chain operations.',
      'Implemented a Deep Q-Network (DQN) to learn optimal inventory and pricing strategies.',
      'Trained the model to balance holding and shortage costs (and learn optimal routing paths in a custom warehouse/delivery simulation), resulting in an upward reward pricing policy.',
      'Achieved a 15% reduction in total supply chain costs and a 12% increase in inventory turnover rates.',
    ],
  },
  {
    id: 'prowiz-pipelines',
    index: '03',
    year: '2026',
    category: 'data',
    title: 'Cloud Connectors',
    subtitle: '6 GCP Cloud Run connectors + factory VPN/SSH telemetry',
    period: 'Jan 2026 — Mar 2026',
    metric: '6 connectors · CI/CD',
    stack: 'GCP / CLOUD RUN / BIGQUERY / PYTHON',
    tags: ['GCP Cloud Run', 'BigQuery', 'Python', 'CI/CD', 'VPN/SSH'],
    github: null,
    summary: 'Production data connectors, repaired BigQuery jobs, and real-time PLC/IP camera monitoring engineered at ProWiz Analytics.',
    details: [
      'Engineered 6 new data connectors for platforms including Meta Ads, TikTok Ads, and Instagram Insights, each paired with a full CI/CD pipeline.',
      'Diagnosed and resolved broken Cloud Run jobs on GCP (BigQuery schema mismatches, insert errors, Cloud Logging integration).',
      'Built a Cloud Run monitoring job to track health and execution status across all deployed connector jobs.',
      'Designed and deployed a Python-based factory server monitoring system over VPN tunneling and SSH for real-time PLC and IP camera health.',
    ],
  },
  {
    id: 'bnhs-migration',
    index: '04',
    year: '2025',
    category: 'data',
    title: 'Bird Migration Analysis',
    subtitle: 'Environmental & route analysis on Bombay Natural History Society (BNHS) data',
    period: 'MIT-WPU Research',
    metric: 'BNHS · Conservation',
    stack: 'DATA ANALYTICS / CONSERVATION',
    tags: ['Data Analytics', 'BNHS Dataset', 'Climate & Geography'],
    github: null,
    summary: 'Ongoing research analyzing bird migration patterns using Bombay Natural History Society (BNHS) data to understand how climate and geography shape migratory routes.',
    details: [
      'Analyzes migration patterns using records from the Bombay Natural History Society (BNHS).',
      'Studies environmental impacts — specifically climate and geography — on migratory route shifts.',
      'Aims to contribute data-driven insights toward biodiversity understanding and conservation efforts.',
    ],
  },
  {
    id: 'nids',
    index: '05',
    year: 'OSS',
    category: 'security',
    title: 'Intrusion Detection',
    subtitle: 'Network Intrusion Detection System (public GitHub repo)',
    period: 'Open Source',
    metric: 'GitHub · first.ipynb',
    stack: 'PYTHON / JUPYTER / SECURITY',
    tags: ['Python', 'Jupyter Notebook', 'Security'],
    github: 'https://github.com/Aad1-tya/Network-Intrusion-Detection-System',
    summary: 'Public GitHub repository containing network intrusion detection notebook work (first.ipynb).',
    details: [
      'Public repository hosted at github.com/Aad1-tya/Network-Intrusion-Detection-System.',
      'Contains first.ipynb as the notebook entry point.',
      'Inspect the repository on GitHub for the full code and implementation details.',
    ],
  },
];

export const DESIGN_POSTERS = [
  { src: './images/yeezus.jpg', title: 'Yeezus', label: 'Poster', sub: 'Graphic Design · @needr.a', bg: '#0e0e0d' },
  { src: './images/vagabond.jpg', title: 'Vagabond', label: 'Print', sub: 'Graphic Design · @needr.a', bg: '#d4d2cd' },
  { src: './images/medusa.jpg', title: 'Medusa', label: 'NEEDRA', sub: 'Graphic Design · Signed NEEDRA', bg: '#ffffff', top: true },
  { src: './images/kobe.jpg', title: 'Kobe', label: 'Type', sub: 'Graphic Design · @needr.a', bg: '#c9c7c2' },
];

export const GALLERY_PHOTOS = [
  { src: './images/portrait.jpg', title: 'Aaditya Singh Tomar', label: 'Portrait', sub: 'Pune · Outdoors between builds', objPos: 'center 28%' },
  { src: './images/japan-expo.jpg', title: 'Smart & Innovative Factory Expo', label: 'Japan', sub: 'Japan International Immersion · MIT-WPU', objPos: 'center center' },
];

export const LIGHTBOX_ITEMS = [...DESIGN_POSTERS, ...GALLERY_PHOTOS];

export const RECOGNITION = [
  { name: 'HackMit Peacathon', desc: '3rd Prize overall', tag: '200+ TEAMS', accent: true },
  { name: 'Smart India Hackathon', desc: 'Top 50 at MIT-WPU', tag: '500+ TEAMS', accent: true },
  { name: 'Hack-Mit Ideathon', desc: 'Appreciation Prize · Team coderunners (AI mental health app)', tag: 'WIN' },
  { name: 'Deloitte Australia · Forage', desc: 'Data Analytics Job Simulation · ID J2xvRLRP5GMN9Htqg', tag: 'MAY 2025' },
  { name: 'HackerRank Distributed Systems', desc: 'Certificate of Appreciation · Cloud Computing Challenge', tag: 'MAR 2025' },
  { name: 'Advent of Cyber', desc: 'TryHackMe · ID THM-FASENX9ZOU', tag: 'DEC 2024' },
];

export const TERMINAL_COMMANDS = {
  help: 'commands: neofetch, whoami, ls, cat dotfiles.txt, pacman -Syu, coffee, crt, orange, sudo rm -rf /, clear',
  whoami: 'Aaditya Singh Tomar — CS @ MIT-WPU (2026), ML & Data Engineering Intern @ ProWiz Analytics, Arch Linux daily driver.',
  ls: 'dotfiles.txt   satframes/   chain-rl/   cloud-connectors/   bnhs-migration/   nids/',
  'cat dotfiles.txt': '01. Never leave defaults untouched.\n02. If it breaks at 2 AM, fix it before sleeping.\n03. Tweaking keybinds counts as productivity.',
  'pacman -syu': ':: Synchronizing package databases...\n core is up to date\n extra is up to date\n there is nothing to do.',
  coffee: '[████████░░] 80% caffeinated — ready to fix BigQuery schemas.',
  'sudo rm -rf /': 'Permission denied — those dotfiles took too long to configure.',
  neofetch: `      /\\         aaditya@archlinux\n     /  \\        -----------------\n    /\\   \\       OS: Arch Linux (daily driver)\n   /      \\      Loc: Pune, IN\n  /   ,,   \\     Focus: ML, Data Pipelines, Security\n /   |  |  -\\    Setup: Custom-tuned dotfiles\n/_-''    ''-_\\   Design: @needr.a`,
};
