export const BRANCHES = [
  { id:'cs',   name:'Computer Science & IT',    short:'CS/IT', icon:'💻', color:'#2f81f7', colorBg:'#1c2d42', desc:'Algorithms, OS, DBMS, Networks, TOC, Compiler Design',            topics:240 },
  { id:'ece',  name:'Electronics & Comm. Engg', short:'ECE',   icon:'📡', color:'#a371f7', colorBg:'#1e1a2e', desc:'Signals, Analog/Digital, Communications, VLSI, Electromagnetics', topics:210 },
  { id:'ee',   name:'Electrical Engineering',   short:'EE',    icon:'⚡', color:'#d29922', colorBg:'#2d2208', desc:'Power Systems, Electrical Machines, Control, Power Electronics',   topics:180 },
  { id:'me',   name:'Mechanical Engineering',   short:'ME',    icon:'⚙️', color:'#f0883e', colorBg:'#2d1b00', desc:'Thermodynamics, Fluid Mechanics, SOM, Theory of Machines',         topics:195 },
  { id:'ce',   name:'Civil Engineering',        short:'CE',    icon:'🏗️', color:'#2dd4bf', colorBg:'#0d2a27', desc:'Structural Analysis, Geotechnical, Fluid Mechanics, Transportation',topics:175 },
  { id:'math', name:'Engineering Mathematics',  short:'MATH',  icon:'∑',  color:'#3fb950', colorBg:'#1a2e1a', desc:'Linear Algebra, Calculus, DEs, Probability — Common for all GATE', topics:160 },
]

export const SUBJECTS = {
  cs:   ['Algorithms & Data Structures','Operating Systems','Computer Networks','Database Management (DBMS)','Theory of Computation','Compiler Design','Computer Architecture','Discrete Mathematics'],
  ece:  ['Signals & Systems','Analog Circuits','Digital Electronics','Communication Systems','Electromagnetics','Control Systems','VLSI Design','Microprocessors & Embedded'],
  ee:   ['Control Systems','Power Systems','Electrical Machines','Power Electronics','Circuit Theory','Signals & Systems','Measurement & Instrumentation'],
  me:   ['Thermodynamics','Fluid Mechanics','Strength of Materials','Theory of Machines','Manufacturing Processes','Heat Transfer','Engineering Mechanics','Machine Design'],
  ce:   ['Structural Analysis','Geotechnical Engineering','Fluid Mechanics','Transportation Engineering','Environmental Engineering','Concrete Structures','Steel Structures'],
  math: ['Linear Algebra','Calculus & Analysis','Differential Equations','Probability & Statistics','Numerical Methods','Transforms (Laplace, Fourier)'],
}

export const CHAPTERS = {
  'Algorithms & Data Structures': ['Complexity Analysis','Sorting Algorithms','Searching Techniques','Trees & Binary Trees','Graphs — BFS & DFS','Dynamic Programming','Greedy Algorithms','Hashing','Heaps & Priority Queue','String Algorithms'],
  'Operating Systems':            ['Process Management','CPU Scheduling','Process Synchronization','Deadlock','Memory Management','Virtual Memory','File Systems','I/O Management','Disk Scheduling'],
  'Computer Networks':            ['OSI & TCP/IP Model','Data Link Layer','Network Layer — IP','Transport Layer — TCP/UDP','Application Layer','Routing Algorithms','Congestion Control','Network Security'],
  'Database Management (DBMS)':   ['ER Model','Relational Algebra','SQL','Normalization','Transactions & ACID','Concurrency Control','Indexing & B-Trees'],
  'Theory of Computation':        ['Finite Automata','Regular Languages','Context Free Grammar','Pushdown Automata','Turing Machines','Decidability'],
  'Compiler Design':              ['Lexical Analysis','Syntax Analysis','Semantic Analysis','Intermediate Code','Code Optimization','Code Generation'],
  'Computer Architecture':        ['Number Systems','Boolean Algebra','Combinational Circuits','Sequential Circuits','CPU Design','Pipelining','Memory Hierarchy','I/O Organization'],
  'Discrete Mathematics':         ['Set Theory','Logic & Propositions','Relations & Functions','Graph Theory','Combinatorics','Probability'],
  'Signals & Systems':            ['Introduction to Signals','Fourier Series','Fourier Transform','Laplace Transform','Z-Transform','Sampling Theorem','LTI Systems','Convolution','DTFT & DFT','State Space Analysis'],
  'Analog Circuits':              ['Diodes & Applications','BJT Biasing','BJT Amplifiers','FET & MOSFET','Op-Amp Basics','Op-Amp Applications','Oscillators','Power Amplifiers'],
  'Digital Electronics':          ['Number Systems','Boolean Algebra','Combinational Circuits','Multiplexers & Decoders','Sequential Circuits','Flip-Flops','Counters & Registers','ADC & DAC'],
  'Communication Systems':        ['Amplitude Modulation','Frequency Modulation','Phase Modulation','Sampling & Quantization','PCM & Digital Modulation','Noise in Communication','Information Theory'],
  'Electromagnetics':             ['Vector Calculus','Electrostatics','Magnetostatics','Maxwell Equations','Electromagnetic Waves','Transmission Lines','Antennas'],
  'Control Systems':              ['Transfer Functions','Block Diagrams','Signal Flow Graphs','Time Response Analysis','Frequency Response','Stability — Routh Criterion','Root Locus','Bode Plots','Compensators'],
  'VLSI Design':                  ['CMOS Technology','Logic Gates in CMOS','Combinational VLSI','Sequential VLSI','Memory Circuits','VLSI Testing'],
  'Microprocessors & Embedded':   ['8085 Architecture','8085 Instruction Set','8086 Architecture','Interrupts','Interfacing','Embedded C Basics'],
  'Power Systems':                ['Power System Basics','Transmission Lines','Cable Parameters','Load Flow Analysis','Fault Analysis','Protection Systems','Stability'],
  'Electrical Machines':          ['DC Machines — Construction','DC Motor Characteristics','DC Generator','Transformers','Induction Motors','Synchronous Machines','Special Machines'],
  'Power Electronics':            ['Power Semiconductor Devices','Rectifiers','Choppers','Inverters','AC Voltage Controllers','Cycloconverters'],
  'Circuit Theory':               ['Basic Circuit Laws','Mesh & Node Analysis','Network Theorems','Resonance','Two-Port Networks','Transient Analysis','Frequency Response'],
  'Measurement & Instrumentation':['Measuring Instruments','Bridge Circuits','CRO & DSO','Transducers','Signal Conditioning','Data Acquisition'],
  'Thermodynamics':               ['Basic Concepts & Zeroth Law','First Law of Thermodynamics','Second Law & Entropy','Properties of Pure Substances','Ideal & Real Gases','Thermodynamic Cycles','Refrigeration & Air Conditioning','Psychrometrics'],
  'Fluid Mechanics':              ['Fluid Properties & Statics','Pressure Measurement','Buoyancy & Flotation','Kinematics of Fluid Flow','Bernoulli Equation','Flow Through Pipes','Boundary Layer Theory','Turbomachinery'],
  'Strength of Materials':        ['Stress & Strain','Axial Loading','Shear Force & Bending Moment','Bending Stresses','Shear Stresses in Beams','Deflection of Beams','Torsion','Columns & Struts','Thick & Thin Cylinders'],
  'Theory of Machines':           ['Mechanisms & Machines','Velocity & Acceleration Analysis','Gear Trains','Cams & Followers','Flywheel','Governors','Balancing of Rotating Masses','Vibrations'],
  'Manufacturing Processes':      ['Casting Processes','Metal Forming','Welding Processes','Metal Cutting Theory','Turning & Milling','Grinding','Metrology & Inspection'],
  'Heat Transfer':                ['Conduction Fundamentals','1D Steady Conduction','Extended Surfaces (Fins)','Transient Conduction','Convection Basics','Forced Convection','Natural Convection','Radiation Heat Transfer','Heat Exchangers'],
  'Engineering Mechanics':        ['Static Equilibrium','Trusses & Frames','Friction','Virtual Work','Kinematics of Particles','Newton Laws — Dynamics','Work-Energy Method','Impulse-Momentum'],
  'Machine Design':               ['Design Philosophy & Safety','Stress Concentration','Fatigue Failure','Shaft Design','Keys & Couplings','Bearings','Gears Design','Springs','Bolted Joints'],
  'Structural Analysis':          ['Static Indeterminacy','Method of Sections','Virtual Work','Slope Deflection Method','Moment Distribution','Influence Lines','Matrix Methods','Plastic Analysis'],
  'Geotechnical Engineering':     ['Soil Classification','Water in Soil','Effective Stress','Compaction','Consolidation','Shear Strength','Shallow Foundations','Pile Foundations','Earth Pressure','Slope Stability'],
  'Transportation Engineering':   ['Highway Geometric Design','Pavement Design','Traffic Engineering','Railway Engineering','Airport Planning'],
  'Environmental Engineering':    ['Water Quality','Water Treatment','Sewage Treatment','Air Pollution','Solid Waste Management'],
  'Concrete Structures':          ['Limit State Design','Singly Reinforced Beams','Doubly Reinforced Beams','T-Beams','Columns','Slabs','Footings','Prestressed Concrete'],
  'Steel Structures':             ['Steel Properties & ISA','Tension Members','Compression Members','Beams','Connections — Bolted','Connections — Welded','Plate Girders'],
  'Linear Algebra':               ['Matrices — Types & Operations','Determinants','System of Linear Equations','Eigenvalues & Eigenvectors','Cayley-Hamilton Theorem','Quadratic Forms'],
  'Calculus & Analysis':          ['Limits & Continuity','Differentiation','Partial Derivatives','Maxima & Minima','Integration Techniques','Multiple Integrals','Vector Calculus','Gradient, Divergence, Curl'],
  'Differential Equations':       ['First Order ODE','Second Order ODE','Higher Order Linear ODE','Cauchy-Euler Equation','Power Series Solutions','Partial Differential Equations'],
  'Probability & Statistics':     ['Probability Basics','Bayes Theorem','Random Variables','Probability Distributions','Expected Value & Variance','Sampling Distributions','Hypothesis Testing'],
  'Numerical Methods':            ['Error Analysis','Root Finding Methods','Interpolation','Numerical Differentiation','Numerical Integration','ODE — Numerical Methods'],
  'Transforms (Laplace, Fourier)':['Laplace Transform','Inverse Laplace','Fourier Series','Fourier Transform','Z-Transform','Applications'],
}

// slug helpers
export const slugify  = (s) => s.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'').replace(/--+/g,'-')
export const deslugify = (s) => s.replace(/-/g,' ')

export const getBranchById    = (id)   => BRANCHES.find(b => b.id === id)
export const getSubjectsByBranch = (id) => SUBJECTS[id] || []
export const getChaptersBySubject = (name) => CHAPTERS[name] || []

// Find branch + subject from slugs
export const findBranch  = (slug) => BRANCHES.find(b => b.id === slug)
export const findSubject = (branchId, slug) =>
  (SUBJECTS[branchId] || []).find(s => slugify(s) === slug)
