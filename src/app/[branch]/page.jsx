import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '../../components/ui/Navbar'
import Footer from '../../components/ui/Footer'
import { BRANCHES, SUBJECTS, CHAPTERS, findBranch, slugify } from '../../data'

export async function generateStaticParams() {
  return BRANCHES.map(b => ({ branch: b.id }))
}

export async function generateMetadata({ params }) {
  const branch = findBranch(params.branch)
  if (!branch) return {}
  return {
    title: `${branch.name} Notes for GATE | QuickRevise`,
    description: `Complete chapter-wise notes for GATE ${branch.short}. Covers ${branch.desc}.`,
  }
}

export default function BranchPage({ params }) {
  const branch = findBranch(params.branch)
  if (!branch) notFound()
  const subjects = SUBJECTS[branch.id] || []

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
      <style>{`.subj-card:hover { border-color:${branch.color} !important; background:${branch.color}12 !important; transform:translateY(-1px); }`}</style>
      <Navbar />
      <main style={{ flex:1, maxWidth:960, margin:'0 auto', padding:'32px 24px 60px', width:'100%' }}>
        {/* Breadcrumb */}
        <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#7d8590', marginBottom:24, flexWrap:'wrap' }}>
          <Link href="/" style={{ color:'#7d8590', textDecoration:'none' }}>Home</Link>
          <span style={{ color:'#30363d' }}>›</span>
          <span style={{ color:'#f0f6fc' }}>{branch.name}</span>
        </div>

        {/* Branch header */}
        <div style={{ background:`${branch.color}12`, border:`1.5px solid ${branch.color}30`, borderRadius:16, padding:'28px 32px', marginBottom:32, display:'flex', gap:20, alignItems:'flex-start', flexWrap:'wrap' }}>
          <span style={{ fontSize:52, lineHeight:1, flexShrink:0 }}>{branch.icon}</span>
          <div style={{ flex:1, minWidth:200 }}>
            <h1 style={{ fontSize:'clamp(22px,4vw,30px)', fontWeight:900, color:'#f0f6fc', marginBottom:8, letterSpacing:'-0.5px' }}>
              {branch.name} Notes for GATE
            </h1>
            <p style={{ fontSize:14.5, color:'#7d8590', marginBottom:16, lineHeight:1.7 }}>
              Chapter-wise concept notes, key formulas, and GATE PYQs. Updated for GATE 2026.
            </p>
            <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
              {[`${subjects.length} Subjects`,`${branch.topics} Topics`,'Free Access','GATE 2026'].map(tag => (
                <span key={tag} style={{ background:`${branch.color}22`, color:branch.color, border:`1px solid ${branch.color}30`, padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700 }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Subject grid */}
        <h2 style={{ fontSize:18, fontWeight:800, color:'#f0f6fc', marginBottom:16 }}>Subjects</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:14 }}>
          {subjects.map(sub => {
            const chapters = CHAPTERS[sub] || []
            return (
              <Link key={sub} href={`/${branch.id}/${slugify(sub)}`} style={{ textDecoration:'none' }}>
                <div className="subj-card" style={{ border:'1px solid #30363d', borderRadius:10, padding:'16px 18px', cursor:'pointer', transition:'all .18s', background:'#161b22' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:14.5, color:'#f0f6fc', lineHeight:1.3, marginBottom:4 }}>{sub}</div>
                      <div style={{ fontSize:12, color:'#7d8590' }}>{chapters.length} chapters</div>
                    </div>
                    <span style={{ color:branch.color, fontSize:20, fontWeight:700 }}>›</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </main>
      <Footer />
    </div>
  )
}
