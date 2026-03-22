// Mock content — replace with real Spring Boot API calls later
export const SAMPLE_CONTENT = {
  'me__Thermodynamics__First Law of Thermodynamics': {
    title: 'First Law of Thermodynamics',
    desc: 'Energy conservation, internal energy, work and heat — complete GATE ME guide.',
    readTime: '10 min',
    difficulty: 'Medium',
    toc: ['Concept','Key Equations','Types of Systems','SFEE Applications','GATE Tips'],
    blocks: [
      { type:'para', text:'The **First Law of Thermodynamics** is the law of **energy conservation** applied to thermodynamic systems. It states that energy can neither be created nor destroyed — only converted from one form to another.' },
      { type:'callout', variant:'info', icon:'💡', label:'Statement', text:'For a closed system: **Q = ΔU + W**, where Q is heat added, ΔU is change in internal energy, and W is work done by the system.' },
      { type:'h2', text:'Core Equations' },
      { type:'formula', label:'First Law — Closed System', text:'Q = ΔU + W     →     Q − W = ΔU' },
      { type:'formula', label:'For a Complete Cycle (ΔU = 0)', text:'∮δQ = ∮δW     →     Net Heat = Net Work', secondary:true },
      { type:'formula', label:'Steady Flow Energy Equation (SFEE)', text:'Q − W = (h₂−h₁) + (V₂²−V₁²)/2 + g(z₂−z₁)' },
      { type:'h2', text:'Types of Systems' },
      { type:'table', headers:['System','Mass Transfer','Energy Transfer','Example'],
        rows:[['Closed','❌ No','✅ Yes','Piston-cylinder'],['Open','✅ Yes','✅ Yes','Turbine, Pump'],['Isolated','❌ No','❌ No','Universe (ideal)']] },
      { type:'h2', text:'GATE Tips 🎯' },
      { type:'callout', variant:'gate', icon:'🎯', label:'Most Asked', text:'SFEE applications — turbines, compressors, nozzles — appear in almost every GATE ME paper.' },
      { type:'tips', items:[
        { label:'Sign', tip:'Heat added to system → +Q. Work done BY system → +W.' },
        { label:'Nozzle', tip:'Q=0, W=0 → h₁ + V₁²/2 = h₂ + V₂²/2. Enthalpy drops, velocity increases.' },
        { label:'Turbine', tip:'Q≈0 → W = h₁ − h₂. Work output = enthalpy drop.' },
        { label:'Cycle', tip:'For complete cycle: ΔU = 0, so net heat = net work.' },
      ]},
    ]
  },
  'ece__Signals & Systems__Laplace Transform': {
    title: 'Laplace Transform',
    desc: 'Definition, ROC, properties, transform pairs, and GATE ECE tips.',
    readTime: '12 min',
    difficulty: 'Hard',
    toc: ['What is Laplace?','Core Formula','ROC','Key Properties','Transform Pairs','GATE Tips'],
    blocks: [
      { type:'para', text:'The **Laplace Transform** converts a time-domain signal `f(t)` into a complex frequency-domain function `F(s)`, where `s = σ + jω`. It handles a wider class of signals than Fourier Transform because of the damping factor `e^(−σt)`.' },
      { type:'callout', variant:'info', icon:'💡', label:'Key Insight', text:'Think of Laplace as a **generalized Fourier Transform**. When σ = 0, it reduces to the Fourier Transform — making Laplace more powerful.' },
      { type:'h2', text:'Core Formula' },
      { type:'formula', label:'Forward (Unilateral)', text:'F(s) = ∫₀^∞  f(t) · e^(−st) dt,    where s = σ + jω' },
      { type:'formula', label:'Inverse Transform', text:'f(t) = (1/2πj) ∫_(σ−j∞)^(σ+j∞)  F(s) · e^(st) ds', secondary:true },
      { type:'h2', text:'Key Properties' },
      { type:'table', headers:['Property','f(t)','F(s)'],
        rows:[['Linearity','af+bg','aF+bG'],['Differentiation','f′(t)','sF(s)−f(0⁻)'],['Integration','∫₀ᵗf(τ)dτ','F(s)/s'],['Convolution','f*g','F·G'],['Initial Value','f(0⁺)','lim s→∞ sF(s)'],['Final Value','f(∞)','lim s→0 sF(s)']] },
      { type:'h2', text:'Transform Pairs' },
      { type:'table', headers:['f(t)','F(s)','ROC'],
        rows:[['δ(t)','1','All s'],['u(t)','1/s','Re(s)>0'],['e^(−at)u(t)','1/(s+a)','Re(s)>−a'],['sin(ωt)u(t)','ω/(s²+ω²)','Re(s)>0'],['cos(ωt)u(t)','s/(s²+ω²)','Re(s)>0']] },
      { type:'h2', text:'GATE Tips 🎯' },
      { type:'tips', items:[
        { label:'IVT', tip:'Works only if degree(numerator) < degree(denominator).' },
        { label:'FVT', tip:'Works only if all poles of sF(s) are in left half plane.' },
        { label:'Inverse', tip:'Always do partial fractions first, then use transform pairs table.' },
        { label:'Stability', tip:'All poles in LHP → stable. Poles in RHP → unstable.' },
      ]},
    ]
  },
}

export function getContent(branchId, subjectName, chapterName) {
  const key = `${branchId}__${subjectName}__${chapterName}`
  return SAMPLE_CONTENT[key] || {
    title: chapterName,
    desc: `Complete notes for ${chapterName} — ${subjectName}.`,
    readTime: '8 min',
    difficulty: 'Medium',
    toc: ['Introduction','Key Concepts','Formulas','GATE Tips'],
    blocks: [
      { type:'callout', variant:'info', icon:'📝', label:'Content Coming Soon', text:`Detailed notes for **${chapterName}** are being prepared. Check back soon!` },
      { type:'para', text:`This chapter covers important concepts from **${subjectName}** that are frequently tested in GATE and other competitive exams.` },
      { type:'h2', text:'GATE Tips 🎯' },
      { type:'tips', items:[
        { label:'Tip 1', tip:'Always check units in numerical problems.' },
        { label:'Tip 2', tip:'Practice previous year questions from this chapter.' },
        { label:'Tip 3', tip:'Draw diagrams wherever possible — it helps visualize.' },
      ]},
    ],
  }
}
