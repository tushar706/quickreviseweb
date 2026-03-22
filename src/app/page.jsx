'use client'
import Link from 'next/link'
import Navbar from '../components/ui/Navbar'
import Footer from '../components/ui/Footer'
import { BRANCHES, SUBJECTS, slugify } from '../data'

export default function HomePage() {
  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
      <style>{`
        .branch-card { transition:all .2s; }
        .subject-row { transition:background .12s; }
        .math-banner { transition:box-shadow .2s; }
        .math-banner:hover { box-shadow:0 4px 20px rgba(63,185,80,.2); }
      `}</style>
      <Navbar />
      <main style={{ flex:1 }}>
        <Hero />
        <BranchGrid />
      </main>
      <Footer />
    </div>
  )
}

function Hero() {
  return (
    <section style={{ background:'linear-gradient(135deg,#0d1117 0%,#161b22 60%,#0d1117 100%)', borderBottom:'1px solid #30363d', padding:'64px 24px 52px', textAlign:'center' }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#1c2d42', color:'#2f81f7', padding:'5px 14px', borderRadius:20, fontSize:12, fontWeight:700, marginBottom:22, border:'1px solid rgba(47,129,247,0.3)' }}>
        ⚡ FREE FOR ALL ASPIRANTS — GATE · ESE · JE
      </div>
      <h1 style={{ fontSize:'clamp(32px,6vw,52px)', fontWeight:900, color:'#f0f6fc', letterSpacing:'-2px', lineHeight:1.1, marginBottom:18 }}>
        Engineering Notes,<br />
        <span style={{ color:'#2f81f7' }}>Topic by Topic.</span>
      </h1>
      <p style={{ fontSize:17, color:'#7d8590', maxWidth:520, margin:'0 auto 32px', lineHeight:1.75 }}>
        Concept notes, key formulas, and PYQs for all core engineering branches.
      </p>
      <div style={{ display:'flex', gap:'clamp(16px,4vw,40px)', justifyContent:'center', flexWrap:'wrap' }}>
        {[['6','Branches'],['1,160+','Topics'],['890+','Formulas'],['2,340+','PYQs']].map(([v,l]) => (
          <div key={l} style={{ textAlign:'center' }}>
            <div style={{ fontSize:26, fontWeight:900, color:'#2f81f7' }}>{v}</div>
            <div style={{ fontSize:12, color:'#7d8590', marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function BranchGrid() {
  return (
    <section style={{ maxWidth:1100, margin:'0 auto', padding:'44px 24px 60px' }}>
      <h2 style={{ fontSize:20, fontWeight:800, color:'#f0f6fc', marginBottom:24 }}>Select Your Branch</h2>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:20 }}>
        {BRANCHES.map(b => <BranchCard key={b.id} branch={b} />)}
      </div>
      <Link href="/math" style={{ display:'block', textDecoration:'none', marginTop:24 }}>
        <div className="math-banner" style={{ background:'linear-gradient(135deg,#1a2e1a,#1e2e1e)', border:'1.5px solid rgba(63,185,80,.3)', borderRadius:12, padding:'20px 28px', display:'flex', justifyContent:'space-between', alignItems:'center', cursor:'pointer' }}>
          <div style={{ display:'flex', alignItems:'center', gap:16 }}>
            <span style={{ fontSize:32 }}>∑</span>
            <div>
              <div style={{ fontWeight:800, fontSize:16, color:'#f0f6fc' }}>Engineering Mathematics</div>
              <div style={{ fontSize:13, color:'#7d8590', marginTop:2 }}>Common for ALL GATE branches — Linear Algebra, Calculus, DEs, Probability, Transforms</div>
            </div>
          </div>
          <span style={{ background:'#3fb950', color:'#fff', padding:'8px 20px', borderRadius:7, fontWeight:700, fontSize:13, flexShrink:0 }}>Start Now →</span>
        </div>
      </Link>
    </section>
  )
}

function BranchCard({ branch: b }) {
  const subjects = SUBJECTS[b.id] || []
  return (
    <div style={{ border:'1.5px solid #30363d', borderRadius:14, overflow:'hidden', background:'#161b22' }}>
      <Link href={`/${b.id}`} style={{ display:'block', textDecoration:'none' }}>
        <div style={{ background:`${b.color}18`, padding:'20px 22px 16px', borderBottom:'1px solid #30363d' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
            <span style={{ fontSize:36, lineHeight:1 }}>{b.icon}</span>
            <span style={{ background:`${b.color}22`, color:b.color, border:`1px solid ${b.color}40`, padding:'2px 9px', borderRadius:12, fontSize:11, fontWeight:700 }}>{b.short}</span>
          </div>
          <div style={{ fontWeight:800, fontSize:17, color:'#f0f6fc', marginTop:12, lineHeight:1.3 }}>{b.name}</div>
          <div style={{ fontSize:12.5, color:'#7d8590', marginTop:6, lineHeight:1.6 }}>{b.desc}</div>
        </div>
      </Link>
      {subjects.slice(0,3).map((sub, si) => (
        <Link key={si} href={`/${b.id}/${slugify(sub)}`} style={{ textDecoration:'none', display:'block' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 18px', borderBottom: si<2 ? '1px solid #30363d' : 'none', cursor:'pointer' }}>
            <span style={{ fontSize:13, color:b.color }}>›</span>
            <span style={{ fontSize:13, color:'#e6edf3', fontWeight:500, flex:1 }}>{sub}</span>
            <span style={{ fontSize:11, color:'#7d8590' }}>{subjects.length} subj</span>
          </div>
        </Link>
      ))}
      <Link href={`/${b.id}`} style={{ textDecoration:'none', display:'block' }}>
        <div style={{ padding:'8px 18px', fontSize:12, color:b.color, fontWeight:600, cursor:'pointer', textAlign:'center', background:`${b.color}12` }}>
          View all {subjects.length} subjects →
        </div>
      </Link>
    </div>
  )
}
