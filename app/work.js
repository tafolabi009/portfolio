const github = 'https://github.com/tafolabi009/';
export const programme =
  'https://web.archive.org/web/20260419212046/https://aaai26.aidd.sg/index.php/posters/';
export const company = 'https://www.genovotech.com/';

export const work = [
  {
    slug: 'asphallea',
    title: 'Asphallea',
    area: 'Agent security',
    tools: 'Rust, Python, Linux',
    summary:
      'What should an AI agent be allowed to do? I built a runtime that checks each tool call against a policy and records the decision.',
    detail:
      'A tool call can look harmless and still launch a process with broad access to the host. I separated the decision to allow a call from the limits on what that process can do. The Python interface handles integration with agents, while the Rust core uses Landlock and seccomp on Linux to restrict execution.',
    note: 'The audit log keeps a record of each decision so a developer can trace a blocked call back to the policy that stopped it.',
    url: 'https://github.com/Asphallea/Asphallea',
  },
  {
    slug: 'synthos',
    title: 'Synthos',
    area: 'Training data',
    tools: 'Synthetic data, Model evaluation',
    summary:
      'I built Synthos at Genovo to test synthetic datasets before a team commits compute to a full training run.',
    detail:
      'A dataset can pass a schema check and still lose important variation across generations. Synthos examines changes in the data distribution and uses smaller proxy models to test how those changes affect learning.',
    note: 'I use these evaluations to investigate early signs of model collapse and identify which data to inspect before scaling up.',
    url: company,
    label: 'Explore Genovo',
  },
  {
    slug: 'ten',
    title: 'Temporal Eigenstate Networks',
    area: 'AI research',
    tools: 'Spectral decomposition, Sequence modelling',
    summary:
      'Can a model track a long sequence without comparing every pair of tokens? My paper explores a way to do that with evolving spectral states.',
    detail:
      'The model represents a sequence as a combination of learned states. As new tokens arrive, phase rotations update the states. The paper describes how this gives a computation that grows linearly with sequence length.',
    note: 'The AAAI-26 AI in Drug Discovery workshop listed this work as poster WS124 in its January 2026 programme.',
    url: 'https://openreview.net/pdf?id=4UOT8uERaT',
    label: 'Read the paper',
  },
  {
    slug: 'tocin',
    title: 'TocinLang',
    area: 'Compiler design',
    tools: 'C++, LLVM, CMake',
    summary:
      'I built a programming language to follow a line of code all the way from text to a running program.',
    detail:
      'The lexer turns characters into tokens. The parser gives them structure, and the type checker checks the meaning of each expression before the compiler emits LLVM IR. That intermediate form supports both just-in-time execution and native compilation.',
    note: 'Working on channels and concurrent functions brought the compiler and runtime together. The language has to describe how tasks communicate, and the runtime has to schedule the work.',
    url: github + 'TocinLang',
  },
  {
    slug: 'tosin-rtos',
    title: 'TocinOS',
    area: 'Operating systems',
    tools: 'C, x86 Assembly',
    summary:
      'Starting at the bootloader, I wrote the code that brings up an x86 kernel, sets up memory and schedules tasks.',
    detail:
      'Before a kernel can run a task, it needs a usable memory layout and a way to respond to hardware. My operating system projects cover that path from early assembly routines to paging and scheduling in C.',
    note: 'A context switch makes the boundary especially clear. The scheduler chooses what runs next, and low-level routines preserve the state needed to resume the previous task.',
    url: github + 'TocinOS',
  },
  {
    slug: 'epoch-vcs',
    title: 'EPOCH VCS',
    area: 'Developer tools',
    tools: 'C++, Rust',
    summary:
      'I built a distributed version control system to explore how repositories store changes, share history and verify what they receive.',
    detail:
      'EPOCH represents history as a graph of linked revisions. Each revision refers to its predecessors by hash, so a repository can check the chain of changes when it receives new history.',
    note: 'Large binary assets make storing a full copy of every revision expensive. I combined C++ diff processing with Rust components to work with the differences between versions.',
    url: github + 'epoch-vcs',
  },
];

export const archive = [
  [
    'taskr',
    'Taskr',
    'Flutter, Node.js',
    'I built a cross-platform marketplace connecting African professionals with international clients. I later explored narrowing the product to a curated network of designers.',
  ],
  [
    'resonance-nn',
    'Resonance Neural Networks',
    'Research manuscript',
    'I explored how frequency-domain representations and holographic memory could store and retrieve information in a sequence model.',
  ],
  [
    'hate-lang',
    'Hate',
    'Rust',
    'I built a register-based bytecode virtual machine with a parser, NaN-boxed values and garbage collection to explore the cost of representing values at runtime.',
    'hate',
  ],
  [
    'navierflow',
    'NavierFlow',
    'Python, Taichi',
    'I worked on interactive GPU fluid simulations using the Navier–Stokes equations and the lattice Boltzmann method.',
    'navierflow',
  ],
  [
    'novalang',
    'NovaLang',
    'Language design',
    'I used this experimental language to explore syntax and how a language implementation interprets a program.',
    'NovaLang',
  ],
  [
    'mri-assistant',
    'MRI Assistant',
    'Machine learning',
    'I explored automated MRI image analysis as a prototype for supporting clinicians in rural settings.',
  ],
  [
    'threat-detection',
    'Threat detection',
    'Applied security',
    'I explored how machine learning can classify security events and help analysts prioritise alerts.',
  ],
].map(([slug, title, tools, summary, repo]) => ({
  slug,
  title,
  tools,
  summary,
  area: 'Project archive',
  url: repo && github + repo,
}));
