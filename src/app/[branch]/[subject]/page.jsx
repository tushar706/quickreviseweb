import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '../../../components/ui/Navbar'
import Footer from '../../../components/ui/Footer'
import { BRANCHES, SUBJECTS, CHAPTERS, findBranch, findSubject, slugify } from '../../../data'

export async function generateStaticParams() {
  const params = []
  BRANCHES.forEach(b => {
    ;(SUBJECTS[b.id] || []).forEach(sub => {
      params.push({ branch: b.id, subject: slugify(sub) })
    })
  })
  return params
}

export async function generateMetadata({ params }) {
  const branch  = findBranch(params.branch)
  const subject = findSubject(params.branch, params.subject)
  if (!branch || !subject) return {}
  return {
    title: `${subject} — GATE ${branch.short} Notes | QuickRevise`,
    description: `Chapter-wise notes for ${subject}. Free study material for GATE ${branch.short}.`,
  }
}

export default function SubjectPage({ params }) {
  const branch  = findBranch(params.branch)
  const subject = findSubject(params.branch, params.subject)
  if (!branch || !subject) notFound()
  const chapters = CHAPTERS[subject] || []

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
      <style>{`
        .ch-row { transition:background .12s; }
        .ch-row:hover { background:${branch.color}12 !important; }
      `}</style>
      <Navbar />
      <main style={{ flex:1, maxWidth:860, margin:'0 auto', padding:'32px 24px 60px', width:'100%' }}>
        {/* Breadcrumb */}
        <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#7d8590', marginBottom:24, flexWrap:'wrap' }}>
          <Link href="/" style={{ color:'#7d8590', textDecoration:'none' }}>Home</Link>
          <span style={{ color:'#30363d' }}>›</span>
          <Link href={`/${branch.id}`} style={{ color:'#7d8590', textDecoration:'none' }}>{branch.short}</Link>
          <span style={{ color:'#30363d' }}>›</span>
          <span style={{ color:'#f0f6fc' }}>{subject}</span>
        </div>

        <h1 style={{ fontSize:'clamp(22px,4vw,30px)', fontWeight:900, color:'#f0f6fc', marginBottom:8, letterSpacing:'-0.5px' }}>
          {subject} — GATE Notes
        </h1>
        <p style={{ fontSize:14.5, color:'#7d8590', marginBottom:28, lineHeight:1.7 }}>
          Complete chapter-wise notes for {subject}. Includes key concepts, formulas, and GATE PYQs.
        </p>

        {/* Chapter list */}
        <div style={{ border:'1px solid #30363d', borderRadius:12, overflow:'hidden' }}>
          {chapters.map((ch, i) => (
            <Link key={ch} href={`/${branch.id}/${params.subject}/chapter-${i+1}`} style={{ textDecoration:'none', display:'block' }}>
              <div className="ch-row" style={{ display:'flex', alignItems:'center', gap:16, padding:'16px 20px', borderBottom: i<chapters.length-1 ? '1px solid #30363d' : 'none', background: i===0 ? `${branch.color}0a` : 'transparent' }}>
                <div style={{ width:30, height:30, borderRadius:'50%', border:`2px solid ${i===0 ? branch.color : '#30363d'}`, background: i===0 ? branch.color : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, color:'white', fontWeight:800, flexShrink:0 }}>
                  {i===0 ? '▶' : i+1}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:11, color: i===0 ? branch.color : '#7d8590', fontWeight:700, textTransform:'uppercase', letterSpacing:'.05em', marginBottom:2 }}>Chapter {i+1}</div>
                  <div style={{ fontSize:14.5, fontWeight: i===0 ? 600 : 500, color: i===0 ? branch.color : '#f0f6fc' }}>{ch}</div>
                </div>
                {i===0
                  ? <span style={{ background:`${branch.color}22`, color:branch.color, padding:'3px 10px', borderRadius:12, fontSize:11, fontWeight:700, flexShrink:0 }}>Start →</span>
                  : <span style={{ color:'#30363d', fontSize:18 }}>›</span>}
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
