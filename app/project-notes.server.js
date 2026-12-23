// Each entry is a heading followed by one or more paragraphs.
export const notes = {
  asphallea: [
    [
      'What happens after “allow”?',
      'Imagine asking an agent to summarise a folder of invoices. It needs to read those files and save a report. What should happen if the document converter it launches tries to read a file from another project?',
      'That question shaped the split in Asphallea. The policy layer decides whether the agent can call the converter. Once the process starts, the operating system has to enforce the limits on its work.',
    ],
  ],
  synthos: [
    [
      'A dataset can look right and teach the wrong lesson',
      'Consider a set of customer messages in which short replies usually mean an issue has been resolved. A generator could reproduce the length of the messages and the proportion of resolved cases perfectly, yet assign the labels at random. A chart of either column on its own would look reassuring.',
      'I want the evaluation to catch a loss of useful relationships like that. A smaller training run gives the team a way to ask which examples have become harder for a model to recognise.',
    ],
    [
      'How I’d use the result',
      'If a proxy model struggles with one category, I’d pull examples from that category and compare them with the reference data. A drop in performance gives me a place to investigate. On its own, it can’t tell me whether the problem lies in the generator, the labels or the proxy model.',
    ],
  ],
  ten: [
    [
      'A question about order',
      '“The valve opened before the alarm” and “The alarm sounded before the valve opened” describe different events. A model that remembers only which words appeared has already lost the distinction. What information about timing can a compact state carry forward?',
      'One way to picture my approach is to imagine several clock hands turning at different rates. A contribution made early in the sequence has more time to rotate than one made near the end. Reading the hands together gives a richer picture of when information arrived than reading a single hand.',
    ],
    [
      'What the complexity claim covers',
      'For a fixed state size, adding another token adds another update. The interesting research question is what the model can still recover after many updates. I’d test that separately from runtime by moving a relevant detail farther and farther away from the question that depends on it.',
    ],
  ],
  tocin: [
    [
      'Two kinds of work behind a function call',
      'Take a function that accepts a number and sends the result over a channel. Before the program runs, the compiler can check whether the value belongs on that channel. It can also point back to the expression that produced a value of the wrong type.',
      'Whether another task is ready to receive the value is a different question. The answer can change on every run. This is where my work on the language meets my work on scheduling.',
    ],
    [
      'Why I chose LLVM',
      'Targeting LLVM lets me work on the rules of the language while using an existing backend to generate machine code. It also gives me a useful place to inspect a translation. If a loop produces the wrong result, I can look at the branches in the intermediate representation and compare them with the control flow I expected.',
    ],
  ],
  'tosin-rtos': [
    [
      'Getting from assembly to C',
      'An ordinary C function makes a quiet assumption. There is somewhere to put a return address and enough usable memory for its local state. Early in boot, the kernel has to arrange that environment itself.',
      'I worked on both sides of that handoff. Assembly gives me direct control over the processor state. Once the stack and memory layout are ready, I can express more of the kernel’s decisions in C.',
    ],
    [
      'A small scheduling experiment',
      'Give two tasks separate counters. Let each task increment its counter, give up the CPU and pick up where it left off. Seeing both counters advance tells me that both tasks ran. To check that they resumed correctly, I’d give them different starting values and different increments, then check the exact sequence each one produces.',
    ],
  ],
  'epoch-vcs': [
    [
      'What belongs to a revision?',
      'Two branches can end up with identical files after very different edits. If I store only the final files, I can recreate the working directory, but I lose the path each author took to get there. The parent links in EPOCH preserve that distinction.',
    ],
    [
      'The cost of reading an old file',
      'Suppose I keep one complete file and a hundred small patches. Saving the next edit may be cheap, but opening the last version could mean applying every patch in sequence.',
      'That makes checkout time as interesting to me as storage size. To compare two storage strategies fairly, I’d measure how much data they write and how many bytes they have to read to reconstruct a revision chosen at random.',
    ],
  ],
  taskr: [
    [
      'Starting with a smaller market',
      'Taskr began with a broad idea. A professional in Africa should be able to find work with clients abroad from a phone. I built the application in Flutter with a Node.js backend. The harder product question was how a client would choose someone they had never worked with.',
      'I explored a narrower version for designers. A client could bring a brief and compare a small set of relevant portfolios. Before building more matching features, I’d want to see whether those introductions led to conversations and paid work. That was a proposal for validating the direction, not a reported launch result.',
    ],
  ],
  'resonance-nn': [
    [
      'How much can a frequency tell you?',
      'Imagine the same short sound played twice, once near the start of a recording and once near the end. The frequencies may be familiar even when the timing changes. That separation between recognising a pattern and locating it is what interests me about spectral representations.',
      'This manuscript explores frequency-domain processing and holographic memory. A useful experiment would be to repeat one pattern at several positions, introduce a similar distractor, then ask the model to retrieve the occurrence associated with a particular cue.',
    ],
  ],
  'hate-lang': [
    [
      'What fits in a register?',
      'In a bytecode interpreter, an addition instruction might read two registers and write the answer into a third. Those registers need a way to distinguish numbers from other values the language supports.',
      'I used NaN boxing to encode different kinds of values in a common word. That choice reaches into the garbage collector. When it scans a live register, it needs to know whether the bits describe an ordinary number or a reference to an object it must keep alive.',
    ],
  ],
  navierflow: [
    [
      'One frame of a fluid simulation',
      'I used Taichi to express work across a grid so many cells could update in parallel on the GPU. In the lattice Boltzmann approach, each cell keeps track of quantities moving in different directions. A step redistributes those quantities locally and passes them to neighbouring cells.',
      'The boundary is where I’d start checking the simulation. A plume can look convincing even while fluid leaks through a wall. In a closed test case, tracking total mass over many steps gives me a check that a single frame cannot provide.',
    ],
  ],
  novalang: [
    [
      'A second place to try a language rule',
      'NovaLang gives me room to explore the consequences of small syntax choices. Consider a name introduced inside a block that already exists outside it. Should the inner declaration hide the outer one, update it or produce an error?',
      'I can write a short program for each interpretation and compare what a reader would expect with what the implementation does. The same example becomes a useful test when I change the rules for resolving names.',
    ],
  ],
  'mri-assistant': [
    [
      'The limits of the prototype',
      'The use case I had in mind was a rural setting where specialist review may take time. The design question was how an image analysis tool could show a clinician which part of a scan prompted a suggestion and leave room for disagreement.',
      'This is an exploratory project. I have no clinical validation results to report. A serious evaluation would need independent review, patient-level separation of training and test data, and examples from different scanners and sites.',
    ],
  ],
  'threat-detection': [
    [
      'What ends up in the review queue?',
      'Imagine an analyst with time to review twenty events. A model might rank twenty nearly identical alerts from one incident at the top. Each alert could be relevant, yet the queue would tell the analyst very little about anything else happening that day.',
      'That is why I’m interested in evaluating the queue as a whole. I’d group related events, count how many distinct incidents appear in the first twenty results and inspect what gets pushed below the cutoff.',
    ],
  ],
};
