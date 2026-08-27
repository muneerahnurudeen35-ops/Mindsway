import { LessonUnit } from '../types';

export const SAMPLE_LESSONS: LessonUnit[] = [
  {
    id: 'human-heart-circulation',
    title: 'The Human Heart & Cardiovascular Circulation',
    category: 'Medicine',
    difficulty: 'Intermediate',
    estimatedMinutes: 15,
    overview:
      'Explore the four-chambered mammalian pump, tracing how deoxygenated blood returns to the lungs and oxygen-rich blood powers every cell in the human body.',
    keyConcepts: [
      { id: 'c1', name: 'Four Chambers & Valves', summary: 'Atria receive blood; thick ventricles pump blood out through one-way valves.' },
      { id: 'c2', name: 'Pulmonary vs. Systemic Circuit', summary: 'Pulmonary sends blood to lungs for gas exchange; systemic supplies the entire body.' },
      { id: 'c3', name: 'Cardiac Electrical Conduction', summary: 'SA Node (the natural pacemaker) initiates synchronous contraction down to the AV node and Purkinje fibers.' },
      { id: 'c4', name: 'Cardiac Cycle & Pressure Dynamics', summary: 'Systole (contraction/ejection) vs Diastole (relaxation/filling).' },
    ],
    readingContent: {
      sections: [
        {
          id: 'sec-1',
          heading: '1. Anatomy of the Four Chambers and One-Way Valves',
          content: `The human heart functions as two synchronized dual-action pumps separated by the muscular **interventricular septum**.

- **Right Atrium & Right Ventricle**: Receive low-oxygen blood from the systemic veins via the **Superior and Inferior Vena Cava** and pump it into the **Pulmonary Arteries** towards the lungs.
- **Left Atrium & Left Ventricle**: Receive freshly oxygenated blood from the **Pulmonary Veins** and propel it into the **Aorta** under high pressure.

Because the **Left Ventricle** must overcome high peripheral systemic resistance to supply the entire body from head to toe, its muscular myocardium is approximately **3x thicker** than the right ventricle.`,
          keyTerms: [
            { term: 'Myocardium', definition: 'The muscular tissue of the heart responsible for rhythmic contractile force.' },
            { term: 'Tricuspid Valve', definition: 'The three-cusp atrioventricular valve on the right side preventing backflow into the right atrium.' },
            { term: 'Bicuspid (Mitral) Valve', definition: 'The two-cusp valve between the left atrium and left ventricle.' },
          ],
          callout: 'Mnemonic: Remember "LAB RAT" — Left Atrium = Bicuspid, Right Atrium = Tricuspid!',
        },
        {
          id: 'sec-2',
          heading: '2. The Two Circuits: Pulmonary and Systemic',
          content: `Blood flow follows a strict, unbroken closed-loop series circuit:
1. **Deoxygenated systemic return**: Body Tissues → Vena Cava → Right Atrium → Tricuspid Valve → Right Ventricle.
2. **Pulmonary oxygenation**: Right Ventricle → Pulmonary Semilunar Valve → Pulmonary Trunk/Arteries → Alveolar Capillaries (where CO₂ is dropped and O₂ is bound to hemoglobin) → 4 Pulmonary Veins.
3. **Systemic distribution**: Pulmonary Veins → Left Atrium → Mitral Valve → Left Ventricle → Aortic Valve → Aorta → Systemic Arterial Tree.`,
          keyTerms: [
            { term: 'Pulmonary Artery', definition: 'The only artery in the adult body carrying deoxygenated blood (heading to lungs).' },
            { term: 'Pulmonary Vein', definition: 'The only vein in the adult body carrying fully oxygenated blood (returning to left atrium).' },
          ],
          callout: 'Clinical Hint: High systemic arterial blood pressure directly increases left ventricular afterload, leading to compensatory left ventricular hypertrophy over time.',
        },
        {
          id: 'sec-3',
          heading: '3. Electrical Conduction: The Synchronous Pacemaker Rhythm',
          content: `The heart does not rely on conscious neural input to beat; it exhibits **autorhythmicity** governed by specialized non-contractile conduction cells:
- **Sinoatrial (SA) Node**: Located in the superior right atrium; generates intrinsic impulses at 60–100 bpm (the "natural pacemaker").
- **Atrioventricular (AV) Node**: Introduces a critical ~0.1 second delay to allow atria to finish emptying before ventricular contraction begins.
- **Bundle of His & Purkinje Fibers**: Rapidly channel electrical depolarization from the cardiac apex upward, ensuring ventricles wring blood upward toward the great arteries.`,
          keyTerms: [
            { term: 'SA Node Delay', definition: 'The physiological ~100ms pause at the AV node ensuring optimal ventricular filling time.' },
          ],
        },
      ],
      summary: `• The heart is a double-pump system: right side drives low-pressure pulmonary gas exchange, left side drives high-pressure systemic oxygen delivery.
• Left ventricular wall thickness reflects systemic vascular resistance.
• The SA node initiates rhythmic depolarization, momentarily paused at the AV node before sweeping up Purkinje fibers.`,
      practicalExamples: [
        'Electrocardiograms (ECGs): P-wave reflects atrial depolarization, QRS complex reflects ventricular contraction, and T-wave marks ventricular repolarization.',
        'Hypertension & Heart Failure: Chronically elevated resistance forces the left ventricle to thicken and stiffen, eventually reducing diastolic filling volume.',
      ],
    },
    audioContent: {
      tutorPersona: 'Dr. Evelyn Vance — Cardiothoracic Educator',
      fullScript: `Hello and welcome to Mindsway. Today, we are taking a fascinating journey through the cardiovascular system. Imagine a pump that contracts over 100,000 times every single day without taking a single coffee break. That is your human heart. 

Let's break down how this works. Think of the heart not as a single chamber, but as two synchronized houses next door to each other. The house on the right is the Pulmonary House. It receives tired, deoxygenated blood returning from your muscles and organs, and sends it off on a quick trip to the lungs to breathe out carbon dioxide and load up on fresh oxygen.

Meanwhile, the house on the left is the Systemic House. It receives that bright red, oxygen-charged blood and flexes its thick muscular wall to propel it into the aorta, all the way to your brain, your liver, and your toes.

Why is the left wall so much thicker? Because pushing blood through millimeters of delicate lung tissue requires very gentle pressure, while pushing blood through miles of systemic capillaries requires substantial force. 

Keep an ear out for the natural rhythm: the SA node fires, the atria squeeze, the AV node holds for a tenth of a second so the blood settles, and then BOOM — the ventricles fire from the bottom up!`,
      sections: [
        {
          timestamp: '0:00',
          heading: 'Introduction: The Dual-Pump Engine',
          narration: 'Welcome! Think of the heart not as a single room, but as two distinct pumps sitting side by side, perfectly synchronized in time.',
        },
        {
          timestamp: '1:15',
          heading: 'Tracing the Flow: Right Side to Lungs',
          narration: 'Deoxygenated blood returns via the vena cava into the right atrium, passes the tricuspid valve, and heads straight to the alveolar capillary beds.',
        },
        {
          timestamp: '2:30',
          heading: 'Left Ventricle Power & The Aortic Surge',
          narration: 'Oxygen-loaded blood fills the left ventricle, which generates powerful systolic pressure to supply the entire systemic circulation.',
        },
        {
          timestamp: '3:45',
          heading: 'The 0.1s Pacemaker Delay Secret',
          narration: 'Why does the AV node pause? To ensure the atria finish emptying completely before the ventricles unleash their upward squeeze.',
        },
      ],
    },
    visualContent: {
      diagrams: [
        {
          id: 'diag-cardio-flow',
          title: 'Cardiovascular Circuit & Oxygenation Cycle',
          type: 'concept-map',
          takeaway: 'Systemic veins return deoxygenated blood to the right heart -> lungs -> left heart -> systemic arteries.',
          nodes: [
            { id: 'n1', label: 'Vena Cava & Systemic Return', description: 'Deoxygenated blood (Low O₂, High CO₂)', color: '#3B82F6', x: 10, y: 50 },
            { id: 'n2', label: 'Right Atrium & Ventricle', description: 'Pulmonary pump passing Tricuspid valve', color: '#60A5FA', x: 30, y: 50 },
            { id: 'n3', label: 'Pulmonary Capillaries (Lungs)', description: 'Gas Exchange: O₂ uptake, CO₂ offloading', color: '#10B981', x: 50, y: 20 },
            { id: 'n4', label: 'Left Atrium & Thick Ventricle', description: 'Systemic pump passing Mitral valve', color: '#EF4444', x: 70, y: 50 },
            { id: 'n5', label: 'Aorta & Systemic Arteries', description: 'High-pressure distribution to all organs', color: '#DC2626', x: 90, y: 50 },
          ],
          connections: [
            { from: 'n1', to: 'n2', label: 'Systemic venous return' },
            { from: 'n2', to: 'n3', label: 'Pulmonary artery (Deox)' },
            { from: 'n3', to: 'n4', label: 'Pulmonary veins (O₂-rich)' },
            { from: 'n4', to: 'n5', label: 'Aortic systolic propulsion' },
            { from: 'n5', to: 'n1', label: 'Capillary exchange in tissues' },
          ],
          steps: [
            { step: 1, title: 'Right Side Loading', description: 'Atria fill passively during diastole; atrial kick tops up 20% volume.' },
            { step: 2, title: 'Pulmonary Oxygenation', description: 'Right ventricular contraction pushes blood across pulmonary capillaries where diffusion occurs.' },
            { step: 3, title: 'Left Ventricular Systolic Ejection', description: 'Left ventricle generates ~120 mmHg pressure to open aortic semilunar valve and perfuse body.' },
          ],
          svgIllustration: `
            <svg viewBox="0 0 700 280" class="w-full h-auto rounded-xl bg-slate-900/60 p-4 border border-slate-700">
              <defs>
                <linearGradient id="blueRed" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#3B82F6"/>
                  <stop offset="50%" stop-color="#10B981"/>
                  <stop offset="100%" stop-color="#EF4444"/>
                </linearGradient>
              </defs>
              <rect x="20" y="70" width="180" height="140" rx="16" fill="#1e293b" stroke="#3b82f6" stroke-width="2"/>
              <text x="110" y="105" text-anchor="middle" fill="#93c5fd" font-size="14" font-weight="bold">RIGHT HEART</text>
              <text x="110" y="130" text-anchor="middle" fill="#cbd5e1" font-size="11">Low Pressure (25/10 mmHg)</text>
              <text x="110" y="150" text-anchor="middle" fill="#60a5fa" font-size="11">Deox Blood (Blue)</text>
              <text x="110" y="180" text-anchor="middle" fill="#94a3b8" font-size="10">RA -> Tricuspid -> RV</text>

              <path d="M 200 110 L 290 50" stroke="#3b82f6" stroke-width="3" stroke-dasharray="6,4" fill="none"/>
              <text x="250" y="70" fill="#93c5fd" font-size="10">Pulmonary Art.</text>

              <rect x="290" y="20" width="140" height="70" rx="14" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
              <text x="360" y="48" text-anchor="middle" fill="#6ee7b7" font-size="13" font-weight="bold">LUNGS (Gas Exch.)</text>
              <text x="360" y="68" text-anchor="middle" fill="#a7f3d0" font-size="10">O₂ binding to Hb</text>

              <path d="M 430 50 L 510 110" stroke="#ef4444" stroke-width="3" fill="none"/>
              <text x="480" y="70" fill="#fca5a5" font-size="10">Pulm. Veins</text>

              <rect x="500" y="70" width="180" height="140" rx="16" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
              <text x="590" y="105" text-anchor="middle" fill="#fca5a5" font-size="14" font-weight="bold">LEFT HEART</text>
              <text x="590" y="130" text-anchor="middle" fill="#cbd5e1" font-size="11">High Pressure (120/80 mmHg)</text>
              <text x="590" y="150" text-anchor="middle" fill="#f87171" font-size="11">Oxygenated Blood (Red)</text>
              <text x="590" y="180" text-anchor="middle" fill="#94a3b8" font-size="10">LA -> Mitral -> Thick LV</text>

              <path d="M 590 210 Q 360 270 110 210" stroke="#a855f7" stroke-width="3" stroke-dasharray="5,5" fill="none"/>
              <text x="360" y="260" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="600">Systemic Capillaries (Body Organs & Muscles)</text>
            </svg>
          `,
        },
      ],
    },
    interactiveContent: {
      activities: [
        {
          id: 'act-cardio-decision',
          type: 'scenario-decision',
          title: 'Clinical Case Simulator: Sudden Aortic Stenosis',
          instruction: 'Analyze the hemodynamic change and select the correct compensatory physiological response:',
          scenario: {
            scenarioText:
              'A 62-year-old patient develops calcific aortic valve stenosis, severely narrowing the orifice through which blood exits the left ventricle into the aorta. Which cellular adaptation will the heart exhibit to maintain cardiac output?',
            options: [
              {
                text: 'The left ventricle myocardium undergoes concentric hypertrophy (thickening) to generate greater intraventricular systolic pressure.',
                feedback:
                  'Correct! To overcome the severe afterload impedance created by the narrowed valve orifice, the left ventricular cardiomyocytes add sarcomeres in parallel (concentric hypertrophy).',
                isBest: true,
              },
              {
                text: 'The right atrium dilates while the left ventricle thins out.',
                feedback: 'Incorrect. The resistance is at the aortic valve (left side), not the right side.',
                isBest: false,
              },
              {
                text: 'The SA node immediately lowers its intrinsic rate below 40 bpm.',
                feedback: 'Incorrect. Bradycardia would further compromise cardiac output; sympathetic reflex actually tends to maintain or increase rate.',
                isBest: false,
              },
            ],
          },
        },
        {
          id: 'act-cardio-clickable',
          type: 'clickable-breakdown',
          title: 'Interactive Cardiac Chamber & Conduction Explorer',
          instruction: 'Click each component to explore its structural role and electrical/mechanical behavior:',
          clickableParts: [
            {
              id: 'part-sa-node',
              label: 'SA Node (Sinoatrial)',
              detail: 'Natural pacemaker located in the upper wall of the Right Atrium. Fires automatic electrical action potentials at 60–100 bpm due to spontaneous funny current (If) sodium inflow.',
              icon: 'Zap',
            },
            {
              id: 'part-av-node',
              label: 'AV Node & 100ms Delay Gate',
              detail: 'Crucial gatekeeper that slows the electrical wave by ~0.10s. This mechanical pause guarantees atria have finished contracting and emptying blood into ventricles before the ventricular squeeze starts.',
              icon: 'Timer',
            },
            {
              id: 'part-lv',
              label: 'Left Ventricular Myocardium',
              detail: 'The high-pressure muscular powerhouse. Possesses 3x wall thickness compared to the right ventricle to withstand the high afterload resistance of systemic arterial circulation.',
              icon: 'Shield',
            },
            {
              id: 'part-valves',
              label: 'Fibrous Valves (Mitral & Tricuspid)',
              detail: 'Supported by chordae tendineae and papillary muscles that anchor the cusps, preventing prolapse and regurgitant backward leakage under intense systolic pressure.',
              icon: 'Layers',
            },
          ],
        },
        {
          id: 'act-cardio-matching',
          type: 'drag-drop-matching',
          title: 'Vessel & Circulation Matcher',
          instruction: 'Pair each vessel with its correct physiological definition:',
          matchingPairs: [
            { left: 'Pulmonary Vein', right: 'Carries oxygen-rich blood from lungs into left atrium' },
            { left: 'Pulmonary Artery', right: 'Carries deoxygenated blood from right ventricle into lungs' },
            { left: 'Aorta', right: 'Highest-pressure systemic vessel distributing oxygenated blood to the body' },
            { left: 'Superior Vena Cava', right: 'Collects deoxygenated venous return from head, neck, and upper limbs' },
          ],
        },
      ],
    },
    videoContent: {
      microSlides: [
        {
          id: 'slide-1',
          title: '1. Dual Circuits: The Two-Pump Engine',
          durationSec: 15,
          visualCue: 'Left vs Right heart side-by-side color coded schematic',
          spokenText: 'Your heart is not one pump — it is two distinct pumps acting in perfect parallel synchrony.',
          bulletPoints: [
            'Right heart = Low-pressure pulmonary circuit (to lungs)',
            'Left heart = High-pressure systemic circuit (to entire body)',
            'Septum prevents oxygenated and deoxygenated blood from mixing',
          ],
          animationType: 'fade-up',
        },
        {
          id: 'slide-2',
          title: '2. The Path of Blood Flow (Step-by-Step)',
          durationSec: 20,
          visualCue: 'Animated pulsing arrow tracing Vena Cava -> RA -> RV -> Lungs -> LA -> LV -> Aorta',
          spokenText: 'Follow the red blood cell: arriving tired from the body, recharged in the lungs, and launched into the aorta.',
          bulletPoints: [
            'Body -> Vena Cava -> Right Atrium -> Tricuspid -> Right Ventricle',
            'Lungs exchange CO₂ for O₂ across thin alveolar membranes',
            'Left Atrium -> Bicuspid (Mitral) -> Left Ventricle -> Aorta',
          ],
          animationType: 'slide-in',
        },
        {
          id: 'slide-3',
          title: '3. The Pacemaker Timing Secret',
          durationSec: 18,
          visualCue: 'Electrical wave sweeping from SA Node -> AV Node delay -> Purkinje fibers',
          spokenText: 'The secret to effective pumping is the tiny 100ms pause at the AV node.',
          bulletPoints: [
            'SA node fires spontaneously at 60-100 bpm',
            'AV node introduces deliberate 0.1s pause for complete filling',
            'Purkinje fibers trigger upward wringing squeeze of ventricles',
          ],
          animationType: 'zoom-pulse',
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-1',
        front: 'Why is the Left Ventricle wall approximately 3x thicker than the Right Ventricle wall?',
        back: 'The Left Ventricle must overcome high systemic vascular resistance to perfuse the entire body, whereas the Right Ventricle only pushes through the low-resistance pulmonary circuit.',
        mnemonic: 'Think: Left = Long distance (whole body), Right = Regional (lungs).',
        conceptTag: 'c1',
        leitnerBox: 1,
      },
      {
        id: 'fc-2',
        front: 'What is the critical physiological role of the 0.10s AV node delay?',
        back: 'It allows sufficient time for the atria to contract and completely empty their blood volume into the ventricles before ventricular systole begins.',
        mnemonic: 'AV = "A Momentary Vacation" for blood to fill.',
        conceptTag: 'c3',
        leitnerBox: 1,
      },
      {
        id: 'fc-3',
        front: 'Which vessels are the only veins in the adult body carrying oxygenated blood?',
        back: 'The 4 Pulmonary Veins (returning from lungs into the left atrium).',
        mnemonic: 'Veins = "Vessels Entering Into Node (Heart)". Pulmonary veins enter with fresh O₂.',
        conceptTag: 'c2',
        leitnerBox: 1,
      },
      {
        id: 'fc-4',
        front: 'What is the mnemonic "LAB RAT" for cardiac atrioventricular valves?',
        back: 'Left Atrium = Bicuspid (Mitral); Right Atrium = Tricuspid.',
        mnemonic: 'L.A.B. (Left Atrium Bicuspid) / R.A.T. (Right Atrium Tricuspid).',
        conceptTag: 'c1',
        leitnerBox: 1,
      },
    ],
    quiz: [
      {
        id: 'q-1',
        type: 'multiple-choice',
        question: 'Which vessel carries freshly oxygenated blood into the left atrium of the heart?',
        options: ['Superior Vena Cava', 'Pulmonary Arteries', 'Pulmonary Veins', 'Coronary Sinus'],
        correctAnswer: 'Pulmonary Veins',
        explanation: 'The pulmonary veins are the unique veins carrying oxygen-rich blood from the pulmonary alveolar capillaries back into the left atrium.',
        conceptTested: 'Pulmonary vs. Systemic Circuit',
        hint: 'Remember which vessel travels FROM the lungs TO the left side of the heart.',
      },
      {
        id: 'q-2',
        type: 'true-false',
        question: 'The right ventricle myocardium is thicker than the left ventricle myocardium because it pumps blood against higher pressure.',
        options: ['True', 'False'],
        correctAnswer: 'False',
        explanation: 'False! The left ventricle is 3x thicker because systemic peripheral vascular resistance is much higher than low pulmonary resistance.',
        conceptTested: 'Four Chambers & Valves',
        hint: 'Which chamber pumps to the entire body vs just the adjacent lungs?',
      },
      {
        id: 'q-3',
        type: 'scenario',
        question: 'If a pharmacological agent selectively blocks conduction through the AV node, what immediate effect is observed on the cardiac cycle?',
        options: [
          'Ventricular depolarization fails or becomes dissociated from atrial contraction.',
          'The SA node immediately stops firing action potentials.',
          'The aorta experiences sudden massive hypertension.',
          'Blood backflows directly into the inferior vena cava.',
        ],
        correctAnswer: 'Ventricular depolarization fails or becomes dissociated from atrial contraction.',
        explanation: 'Because the AV node is the sole electrical conduit bridging the atria to the ventricles across the fibrous cardiac skeleton, AV blockage creates heart block (AV dissociation).',
        conceptTested: 'Cardiac Electrical Conduction',
        hint: 'The AV node is the only electrical bridge between atria and ventricles.',
      },
      {
        id: 'q-4',
        type: 'short-answer',
        question: 'What is the clinical term for the contraction phase of the cardiac cycle when ventricles eject blood?',
        correctAnswer: 'Systole',
        explanation: 'Systole is the phase of muscular contraction where chamber pressure peaks and blood is ejected into the great vessels. Relaxation is Diastole.',
        conceptTested: 'Cardiac Cycle & Pressure Dynamics',
        hint: 'The top number in a blood pressure reading (e.g. 120 / 80).',
      },
    ],
  },
  {
    id: 'photosynthesis-cellular-energy',
    title: 'Photosynthesis & Biochemical Energy Conversion',
    category: 'Science',
    difficulty: 'Intermediate',
    estimatedMinutes: 14,
    overview:
      'Unpack how plant chloroplasts capture solar photons to split water, generate high-energy ATP/NADPH via the electron transport chain, and fix CO₂ into glucose in the Calvin Cycle.',
    keyConcepts: [
      { id: 'p1', name: 'Light Reactions & Photolysis', summary: 'Photons excite chlorophyll electrons in Thylakoids; water is split releasing O₂.' },
      { id: 'p2', name: 'Chemiosmosis & ATP Synthase', summary: 'Proton gradient across thylakoid membrane drives rotary ATP synthesis.' },
      { id: 'p3', name: 'Calvin Cycle & RuBisCO', summary: 'CO₂ is fixed by RuBisCO in the Stroma to synthesize 3-carbon sugars (G3P).' },
    ],
    readingContent: {
      sections: [
        {
          id: 'psec-1',
          heading: '1. The Thylakoid Light-Dependent Reactions',
          content: `Photosynthesis converts electromagnetic solar radiation into stable chemical bonds through two coupled stages: **Light Reactions** in the thylakoid membranes and the **Calvin Cycle** in the stroma.

During the light reactions, **Photosystem II (PSII)** absorbs 680nm photons. This energy excites P680 electrons, which are pulled into the electron transport chain. To replace lost electrons, PSII's oxygen-evolving complex performs **photolysis**:
$$2H_2O \\rightarrow 4H^+ + 4e^- + O_2$$

This reaction is the primary source of breathable atmospheric oxygen on Earth!`,
          keyTerms: [
            { term: 'Photolysis', definition: 'The enzymatic splitting of water molecules by solar photon energy, yielding electrons, protons, and O₂.' },
            { term: 'Thylakoid Lumen', definition: 'The interior compartment of thylakoid discs where protons accumulate to create a steep electrochemical gradient.' },
          ],
          callout: 'Fact: Photosystem II actually acts BEFORE Photosystem I in the linear electron flow pathway despite being discovered second!',
        },
        {
          id: 'psec-2',
          heading: '2. Chemiosmotic ATP Generation & NADPH Reduction',
          content: `As electrons cascade down cytochrome b6f complexes, protons ($H^+$) are actively pumped from the stroma into the thylakoid lumen.

This creates a substantial **proton-motive force** ($\Delta pH \approx 3.5$). Protons can only flow back down into the stroma through **ATP Synthase**, rotating its catalytic head to phosphorylate $ADP + P_i \\rightarrow ATP$.

Simultaneously, **Photosystem I (PSI)** absorbs 700nm light, re-energizing electrons to reduce $NADP^+ \\rightarrow NADPH$ via ferredoxin-NADP+ reductase.`,
          keyTerms: [
            { term: 'ATP Synthase', definition: 'Molecular rotary turbine that synthesizes ATP using the energy of proton motive force.' },
          ],
        },
        {
          id: 'psec-3',
          heading: '3. The Calvin Cycle (Light-Independent Phase)',
          content: `In the fluid stroma, carbon fixation proceeds through 3 phases:
1. **Carbon Fixation**: The abundant enzyme **RuBisCO** attaches inorganic $CO_2$ to a 5-carbon sugar (RuBP), yielding unstable 6-carbon intermediates that split into 3-PGA.
2. **Reduction**: ATP and NADPH reduce 3-PGA into glyceraldehyde-3-phosphate (G3P).
3. **Regeneration**: For every 6 G3P produced, 1 exits to make glucose, and 5 are recycled with ATP to regenerate RuBP.`,
          keyTerms: [
            { term: 'RuBisCO', definition: 'Ribulose-1,5-bisphosphate carboxylase-oxygenase; the world’s most abundant enzyme that catalyzes CO₂ fixation.' },
          ],
        },
      ],
      summary: `• Light reactions occur in thylakoid membranes, producing ATP, NADPH, and O₂ by photolysis.
• The Calvin Cycle operates in the stroma, consuming ATP and NADPH to fix CO₂ into G3P sugar precursors.
• RuBisCO is the rate-limiting enzyme of terrestrial carbon fixation.`,
      practicalExamples: [
        'Crop Yield Engineering: Scientists are engineering modified RuBisCO variants to reduce wasteful photorespiration in hot, arid climates.',
        'Artificial Photosynthesis: Solar-driven photocatalytic cells that split water to produce green hydrogen fuel.',
      ],
    },
    audioContent: {
      tutorPersona: 'Prof. Marcus Chen — Plant Biophysics',
      fullScript: `Imagine if you could hold out your hand in the sunshine and make dinner. That is essentially what green plants do every morning. 

In this lesson, we look at the two halves of the photosynthetic machine: the Solar Panels (Light Reactions in the thylakoids) and the Sugar Bakery (the Calvin Cycle in the stroma).

In the thylakoids, photon energy is so strong that it rips apart water molecules. When water is split, hydrogen protons are trapped inside the tiny thylakoid bag, building up massive pressure like water behind a hydro dam. That pressure rushes through a literal molecular turbine called ATP Synthase, churning out energy packets.

Then, those energy packets travel across the room into the stroma, where an ancient enzyme named RuBisCO grabs floating carbon dioxide molecules from the air and stitches them into sugar. It is the solar-powered foundation of almost all life on our planet!`,
      sections: [
        { timestamp: '0:00', heading: 'The Solar Machine: An Overview', narration: 'Welcome! We examine how plants capture photons to convert water and air into edible chemical energy.' },
        { timestamp: '1:20', heading: 'Thylakoids & The Water-Splitting Spark', narration: 'Discover how PSII absorbs photons to rip electrons from water, releasing oxygen as a byproduct.' },
        { timestamp: '2:40', heading: 'The Proton Dam & ATP Synthase Turbine', narration: 'Understand the chemiosmotic proton gradient driving the microscopic rotary motor of ATP Synthase.' },
        { timestamp: '3:50', heading: 'The Calvin Cycle & RuBisCO in the Stroma', narration: 'How ATP and NADPH power the enzymatic fixation of CO₂ into glucose precursor molecules.' },
      ],
    },
    visualContent: {
      diagrams: [
        {
          id: 'diag-photo-flow',
          title: 'Photosynthesis Coupled Stage Architecture',
          type: 'concept-map',
          takeaway: 'Light Reactions produce ATP + NADPH (using Light & H₂O); Calvin Cycle consumes them to fix CO₂ into Sugar.',
          nodes: [
            { id: 'pn1', label: 'Sunlight & H₂O', description: 'Photons + Water Inflow', color: '#EAB308' },
            { id: 'pn2', label: 'Thylakoid Membrane (Light Reactions)', description: 'PSII, PSI, ETC, Photolysis (O₂ release)', color: '#10B981' },
            { id: 'pn3', label: 'ATP & NADPH Energy Carriers', description: 'Chemical energy intermediates', color: '#3B82F6' },
            { id: 'pn4', label: 'Stroma (Calvin Cycle)', description: 'RuBisCO CO₂ Fixation', color: '#8B5CF6' },
            { id: 'pn5', label: 'G3P & Glucose Sugars', description: 'Stored Biomass & Food', color: '#EC4899' },
          ],
          connections: [
            { from: 'pn1', to: 'pn2', label: 'Photons excite P680; H₂O splits' },
            { from: 'pn2', to: 'pn3', label: 'Generates ATP & NADPH (Releases O₂)' },
            { from: 'pn3', to: 'pn4', label: 'Powers reduction of 3-PGA' },
            { from: 'pn4', to: 'pn5', label: 'Outputs G3P sugar monomers' },
            { from: 'pn4', to: 'pn2', label: 'Recycles ADP + NADP+' },
          ],
          steps: [
            { step: 1, title: 'Photolysis & ETC', description: 'Light splits water into protons, electrons, and O₂ in the thylakoid membrane.' },
            { step: 2, title: 'Proton Gradient & ATP', description: 'Protons accumulate in the lumen and rush through ATP Synthase.' },
            { step: 3, title: 'Carbon Fixation', description: 'RuBisCO fixes gaseous CO₂ into organic 3-carbon sugars in the stroma.' },
          ],
          svgIllustration: `
            <svg viewBox="0 0 700 260" class="w-full h-auto rounded-xl bg-slate-900/60 p-4 border border-slate-700">
              <rect x="30" y="30" width="280" height="200" rx="16" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
              <text x="170" y="65" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="bold">THYLAKOID (Light Reactions)</text>
              <text x="170" y="95" text-anchor="middle" fill="#fde047" font-size="11">Light + H₂O -> O₂</text>
              <text x="170" y="125" text-anchor="middle" fill="#a7f3d0" font-size="11">Proton Gradient Created</text>
              <text x="170" y="155" text-anchor="middle" fill="#93c5fd" font-size="12" font-weight="600">Outputs: ATP + NADPH</text>

              <path d="M 310 90 L 390 90" stroke="#3b82f6" stroke-width="3" marker-end="url(#arrow)" fill="none"/>
              <text x="350" y="80" text-anchor="middle" fill="#93c5fd" font-size="10">ATP / NADPH</text>

              <path d="M 390 170 L 310 170" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4,4" fill="none"/>
              <text x="350" y="195" text-anchor="middle" fill="#94a3b8" font-size="10">ADP + NADP+</text>

              <rect x="390" y="30" width="280" height="200" rx="16" fill="#1e1b4b" stroke="#8b5cf6" stroke-width="2"/>
              <text x="530" y="65" text-anchor="middle" fill="#c4b5fd" font-size="14" font-weight="bold">STROMA (Calvin Cycle)</text>
              <text x="530" y="95" text-anchor="middle" fill="#e9d5ff" font-size="11">CO₂ Inflow + RuBisCO</text>
              <text x="530" y="125" text-anchor="middle" fill="#ddd6fe" font-size="11">Carbon Fixation -> Reduction</text>
              <text x="530" y="155" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="600">Output: G3P (Glucose / Sugar)</text>
            </svg>
          `,
        },
      ],
    },
    interactiveContent: {
      activities: [
        {
          id: 'act-photo-decision',
          type: 'scenario-decision',
          title: 'Agronomic Simulator: Dark Box & Stomata Closure',
          instruction: 'Predict the biochemical outcome when stomata close during extreme drought:',
          scenario: {
            scenarioText:
              'During severe mid-day heat and water stress, a C3 plant tightly closes its stomatal pores to prevent transpiration water loss. What happens to the internal CO₂/O₂ ratio in the stroma and RuBisCO activity?',
            options: [
              {
                text: 'Internal CO₂ depletes while O₂ builds up, causing RuBisCO to bind O₂ instead of CO₂, triggering energy-wasting photorespiration.',
                feedback:
                  'Correct! RuBisCO has oxygenase activity. With stomata sealed, photosynthesis uses up trapped CO₂ while continuing photolysis accumulates O₂, shifting RuBisCO into wasteful photorespiration.',
                isBest: true,
              },
              {
                text: 'The Calvin cycle permanently speeds up because oxygen fuels ATP synthase.',
                feedback: 'Incorrect. Oxygen is a competitor for RuBisCO and does not fuel ATP synthase in chloroplasts.',
                isBest: false,
              },
              {
                text: 'Water photolysis ceases completely within 1 millisecond.',
                feedback: 'Incorrect. Light absorption continues until pigment complexes saturate or photoprotective quenching intervenes.',
                isBest: false,
              },
            ],
          },
        },
        {
          id: 'act-photo-matching',
          type: 'drag-drop-matching',
          title: 'Chloroplast Structure & Role Matcher',
          instruction: 'Match each structure with its primary biochemical event:',
          matchingPairs: [
            { left: 'Thylakoid Membrane', right: 'Site of light harvesting, photolysis, and electron transport' },
            { left: 'Thylakoid Lumen', right: 'Compartment where protons accumulate to form steep pH gradient' },
            { left: 'Stroma', right: 'Fluid matrix containing RuBisCO where Calvin cycle fixes CO₂' },
            { left: 'ATP Synthase', right: 'Rotary enzyme generating ATP as protons escape down gradient' },
          ],
        },
      ],
    },
    videoContent: {
      microSlides: [
        {
          id: 'pslide-1',
          title: '1. Chloroplast Architecture & Dual Phases',
          durationSec: 15,
          visualCue: '3D Cutaway of Chloroplast showing Thylakoids and Stroma',
          spokenText: 'Photosynthesis happens in two distinct compartments inside the chloroplast.',
          bulletPoints: [
            'Thylakoid discs harvest sunlight and split water',
            'Fluid Stroma stitches carbon dioxide into sugars',
            'Coupled together by ATP and NADPH energy shuttles',
          ],
          animationType: 'fade-up',
        },
        {
          id: 'pslide-2',
          title: '2. The Splitting of Water (Photolysis)',
          durationSec: 18,
          visualCue: 'Photons striking Photosystem II and water molecule breaking into 2H+ and O₂',
          spokenText: 'When sunlight strikes Chlorophyll P680, it extracts electrons by tearing apart water.',
          bulletPoints: [
            'Water molecule splits: 2H₂O -> 4H⁺ + 4e⁻ + O₂',
            'Breathable O₂ gas is released to the atmosphere',
            'Protons accumulate inside the thylakoid lumen',
          ],
          animationType: 'slide-in',
        },
        {
          id: 'pslide-3',
          title: '3. RuBisCO and Carbon Fixation',
          durationSec: 16,
          visualCue: 'Calvin Cycle wheel spinning, incorporating gaseous CO₂ into G3P',
          spokenText: 'In the stroma, RuBisCO pulls CO₂ out of the air to make high-energy carbohydrates.',
          bulletPoints: [
            'RuBisCO is the most abundant protein on Earth',
            'Consumes ATP and NADPH produced by the light reactions',
            'Synthesizes G3P to build starch, cellulose, and glucose',
          ],
          animationType: 'zoom-pulse',
        },
      ],
    },
    flashcards: [
      {
        id: 'pfc-1',
        front: 'What is the immediate source of the electrons that replace those excited in Photosystem II?',
        back: 'The photolysis (splitting) of water molecules ($H_2O$), which yields electrons, protons ($H^+$), and oxygen gas ($O_2$).',
        mnemonic: 'Water is the biological donor keeping the solar circuit alive.',
        conceptTag: 'p1',
        leitnerBox: 1,
      },
      {
        id: 'pfc-2',
        front: 'Where in the chloroplast does the Calvin Cycle take place, and what does it consume?',
        back: 'In the fluid Stroma. It consumes $CO_2$, ATP, and NADPH to synthesize 3-carbon sugar precursors (G3P).',
        mnemonic: 'Stroma = Sugar Synthesis Space.',
        conceptTag: 'p3',
        leitnerBox: 1,
      },
      {
        id: 'pfc-3',
        front: 'How is the proton gradient established across the thylakoid membrane?',
        back: 'Protons are released into the lumen during water photolysis and pumped into the lumen by the electron transport chain (cytochrome b6f).',
        conceptTag: 'p2',
        leitnerBox: 1,
      },
    ],
    quiz: [
      {
        id: 'pq-1',
        type: 'multiple-choice',
        question: 'Where is oxygen ($O_2$) generated during the photosynthetic process?',
        options: [
          'In the stroma during carbon fixation',
          'In the thylakoid lumen by photolysis at Photosystem II',
          'At the outer chloroplast membrane during glycolysis',
          'Inside the mitochondrial matrix',
        ],
        correctAnswer: 'In the thylakoid lumen by photolysis at Photosystem II',
        explanation: 'Oxygen is released when water is enzymatically split at the oxygen-evolving complex of Photosystem II inside the thylakoids.',
        conceptTested: 'Light Reactions & Photolysis',
        hint: 'Think about which step breaks apart $H_2O$ to liberate electrons.',
      },
      {
        id: 'pq-2',
        type: 'true-false',
        question: 'The Calvin Cycle operates directly inside the thylakoid lumen without requiring ATP.',
        options: ['True', 'False'],
        correctAnswer: 'False',
        explanation: 'False. The Calvin Cycle occurs in the Stroma and heavily consumes both ATP and NADPH to reduce 3-PGA into G3P.',
        conceptTested: 'Calvin Cycle & RuBisCO',
        hint: 'Is the Calvin cycle in the inner disc or the surrounding fluid stroma?',
      },
    ],
  },
  {
    id: 'python-async-event-loop',
    title: 'Python Async/Await & The Event Loop',
    category: 'Technology',
    difficulty: 'Intermediate',
    estimatedMinutes: 12,
    overview:
      'Master concurrent Python programming: see how cooperative multitasking, coroutines, tasks, and the single-threaded asyncio event loop achieve massive I/O scalability without thread overhead.',
    keyConcepts: [
      { id: 'py1', name: 'Cooperative Multitasking vs Preemptive Threads', summary: 'Coroutines voluntarily yield execution with await while waiting on non-blocking I/O.' },
      { id: 'py2', name: 'The Event Loop Scheduler', summary: 'Single-threaded orchestrator managing task queues and ready callbacks.' },
      { id: 'py3', name: 'Tasks, Futures, and asyncio.gather', summary: 'Concurrent scheduling of multiple coroutines with aggregated results.' },
    ],
    readingContent: {
      sections: [
        {
          id: 'pysec-1',
          heading: '1. Why Async? The I/O Bottleneck Problem',
          content: `In standard synchronous Python, network requests or disk reads block the entire operating system thread. If 1,000 users make API requests taking 200ms each, a synchronous server with 4 worker threads can only process ~20 requests per second.

**Asyncio** solves this using **cooperative multitasking** on a single thread. When a coroutine reaches an I/O operation (like fetching an HTTP resource or querying a database), it executes \`await\` and voluntarily yields control back to the **Event Loop**, allowing other tasks to run while the network packet travels.`,
          keyTerms: [
            { term: 'Coroutine', definition: 'A function defined with `async def` that can suspend its execution at `await` expressions without terminating.' },
            { term: 'Event Loop', definition: 'The core scheduling loop that registers I/O sockets and dispatches ready coroutines.' },
          ],
          callout: 'Golden Rule: Never call a blocking synchronous library (like standard `time.sleep()` or `requests.get()`) inside an async function, or you block the entire event loop for all users!',
        },
        {
          id: 'pysec-2',
          heading: '2. Anatomy of `async def` and `await`',
          content: `Calling an \`async def\` function does **not** execute it immediately; it returns a **coroutine object**.
To execute it, you must either:
1. \`await\` it inside another coroutine.
2. Schedule it as a background \`asyncio.Task\` using \`asyncio.create_task()\`.
3. Pass it to the entrypoint runner \`asyncio.run(main())\`.

\`\`\`python
import asyncio

async def fetch_data(user_id: int):
    print(f"Starting fetch for {user_id}")
    await asyncio.sleep(1.0) # Non-blocking sleep
    return {"id": user_id, "status": "active"}

async def main():
    # Runs concurrently: takes ~1.0s total instead of 3.0s!
    results = await asyncio.gather(
        fetch_data(1),
        fetch_data(2),
        fetch_data(3)
    )
    print(results)

asyncio.run(main())
\`\`\``,
          keyTerms: [
            { term: 'asyncio.gather', definition: 'Concurrent runner that launches multiple awaitables concurrently and collects return values in order.' },
          ],
        },
      ],
      summary: `• Async Python delivers high I/O throughput on a single thread by yielding during network/disk wait times.
• Coroutines yield with 'await'; the event loop switches to whichever task is ready next.
• CPU-bound work (like image processing or machine learning) should use ProcessPoolExecutor, not async coroutines.`,
      practicalExamples: [
        'High-Performance Web APIs: FastAPI uses async handlers to serve tens of thousands of concurrent WebSocket and REST connections per second.',
        'Web Scraping: Crawling 500 web pages concurrently in 3 seconds using `aiohttp` instead of 2 minutes synchronously.',
      ],
    },
    audioContent: {
      tutorPersona: 'Alex Mercer — Senior Backend Architect',
      fullScript: `Think of a synchronous restaurant waiter versus an asynchronous waiter. The synchronous waiter takes an order at Table 1, walks to the kitchen, and stands completely frozen staring at the chef for 20 minutes until the pasta is cooked before he talks to Table 2.

That is what synchronous blocking code does.

An asynchronous waiter takes the order from Table 1, hands the ticket to the kitchen, and immediately turns around to take drink orders from Tables 2, 3, and 4 while the food cooks. When the kitchen bell rings, the waiter serves the pasta.

That waiter is Python's single-threaded Event Loop! When you write 'await', you are telling Python: 'I'm waiting on the network. Go serve someone else until my data arrives.'`,
      sections: [
        { timestamp: '0:00', heading: 'The Restaurant Waiter Analogy', narration: 'Discover why asynchronous code feels like an ultra-efficient waiter serving 50 tables at once.' },
        { timestamp: '1:10', heading: 'Coroutines & The Magic of Yielding', narration: 'How async def and await create non-blocking checkpoints.' },
        { timestamp: '2:20', heading: 'asyncio.gather & Concurrent Tasks', narration: 'Firing off 100 API calls concurrently with clean aggregated results.' },
      ],
    },
    visualContent: {
      diagrams: [
        {
          id: 'diag-async-loop',
          title: 'Event Loop Dispatcher & Task Execution Queue',
          type: 'process-flow',
          takeaway: 'Event loop runs tasks sequentially, switching whenever a task awaits I/O.',
          nodes: [
            { id: 'en1', label: 'Task Queue (Pending Coroutines)', description: 'Task A, Task B, Task C waiting in line', color: '#6366F1' },
            { id: 'en2', label: 'Python Single Thread (Event Loop)', description: 'Executes bytecode until `await` expression', color: '#10B981' },
            { id: 'en3', label: 'OS Non-Blocking I/O (Sockets/Epoll)', description: 'Kernel manages network packets asynchronously', color: '#F59E0B' },
          ],
          connections: [
            { from: 'en1', to: 'en2', label: 'Loop picks next ready task' },
            { from: 'en2', to: 'en3', label: 'Task awaits I/O; registers socket callback' },
            { from: 'en3', to: 'en1', label: 'Socket ready: re-queues coroutine' },
          ],
          steps: [
            { step: 1, title: 'Dispatch', description: 'Event loop grabs Task A from ready queue and runs until `await fetch()`.' },
            { step: 2, title: 'Yield & Register', description: 'Task A yields control; OS watches socket for incoming response bytes.' },
            { step: 3, title: 'Interleaved Execution', description: 'Event loop immediately executes Task B and Task C with zero idle time.' },
          ],
        },
      ],
    },
    interactiveContent: {
      activities: [
        {
          id: 'act-async-matching',
          type: 'drag-drop-matching',
          title: 'Python Concurrency Concept Matcher',
          instruction: 'Match each tool with its optimal use case:',
          matchingPairs: [
            { left: 'Asyncio / Coroutines', right: 'High-concurrency I/O bound tasks (HTTP APIs, WebSockets, DB queries)' },
            { left: 'Multiprocessing', right: 'Heavy CPU-bound computations (cryptography, video rendering, ML)' },
            { left: 'asyncio.create_task()', right: 'Schedules a coroutine immediately in the background' },
            { left: 'time.sleep() in async def', right: 'Anti-pattern: Blocks the entire event loop for all tasks' },
          ],
        },
      ],
    },
    videoContent: {
      microSlides: [
        {
          id: 'vslide-1',
          title: '1. Synchronous vs Asynchronous Execution',
          durationSec: 15,
          visualCue: 'Timeline diagram showing serial vs interleaved parallel execution',
          spokenText: 'Asynchronous Python lets a single thread handle thousands of simultaneous connections.',
          bulletPoints: [
            'Sync: Thread freezes during network/disk wait times',
            'Async: Thread yields instantly to serve other clients',
            'Dramatic 10x-100x improvement in I/O throughput',
          ],
          animationType: 'fade-up',
        },
        {
          id: 'vslide-2',
          title: '2. The Event Loop Engine',
          durationSec: 18,
          visualCue: 'Circular spinning event loop queue routing tasks',
          spokenText: 'The Event Loop checks which tasks have finished waiting and runs their next steps.',
          bulletPoints: [
            'Single thread with zero thread-switching locking overhead',
            'Coroutines voluntarily yield control at every await',
            'Uses Linux epoll / macOS kqueue under the hood',
          ],
          animationType: 'slide-in',
        },
      ],
    },
    flashcards: [
      {
        id: 'pyfc-1',
        front: 'What happens if you run standard `time.sleep(5)` inside an `async def` function in Python?',
        back: 'It halts the entire operating system thread for 5 seconds, completely freezing the Event Loop and stalling ALL other concurrent coroutines.',
        mnemonic: 'Always use `await asyncio.sleep(5)` instead of `time.sleep(5)` in async code!',
        conceptTag: 'py1',
        leitnerBox: 1,
      },
    ],
    quiz: [
      {
        id: 'pyq-1',
        type: 'multiple-choice',
        question: 'Which statement accurately describes how the Python asyncio Event Loop operates?',
        options: [
          'It spawns a new physical OS thread for every coroutine you create.',
          'It runs on a single thread and switches execution between coroutines whenever they hit an `await` checkpoint.',
          'It automatically parallelizes CPU-intensive matrix multiplication across all CPU cores.',
          'It replaces the Python interpreter with a C++ compiled binary at runtime.',
        ],
        correctAnswer: 'It runs on a single thread and switches execution between coroutines whenever they hit an `await` checkpoint.',
        explanation: 'Asyncio is single-threaded cooperative multitasking designed specifically for non-blocking I/O-bound concurrency.',
        conceptTested: 'The Event Loop Scheduler',
        hint: 'Think about cooperative multitasking on a single thread.',
      },
    ],
  },
];
