'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { slugify } from '../../data'

export default function ReaderClient({ branch, subject, chapterName, chapterNum, chapters, allSubjects, content, subjectSlug, branchId }) {
  const [progress,     setProgress]     = useState(0)
  const [dark,         setDark]         = useState(true)
  const [celebrated,   setCelebrated]   = useState(false)
  const [showCeleb,    setShowCeleb]    = useState(false)
  const [starred,      setStarred]      = useState(false)
  const [completed,    setCompleted]    = useState(false)
  const [notesOpen,    setNotesOpen]    = useState(false)
  const [noteText,     setNoteText]     = useState('')
  const [activeSubject,setActiveSubject]= useState(subject)
  const [mobileLeft,   setMobileLeft]  = useState(false)

  const T = dark ? {
    bg:'#0d1117', bg2:'#161b22', bg3:'#21262d', border:'#30363d',
    text:'#e6edf3', muted:'#7d8590', heading:'#f0f6fc', surface:'#161b22', para:'#cdd9e5',
  } : {
    bg:'#ffffff', bg2:'#f7f9fc', bg3:'#eef2f7', border:'#e2e8f0',
    text:'#1e293b', muted:'#64748b', heading:'#0f172a', surface:'#ffffff', para:'#374151',
  }

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total > 0) {
        const pct = Math.round((window.scrollY / total) * 100)
        setProgress(pct)
        if (pct >= 100 && !celebrated) { setCelebrated(true); setShowCeleb(true) }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [celebrated])

  // Reset on chapter change
  useEffect(() => { setCelebrated(false); setShowCeleb(false); setProgress(0) }, [chapterNum])

  const prevHref = chapterNum > 1             ? `/${branchId}/${subjectSlug}/chapter-${chapterNum-1}` : null
  const nextHref = chapterNum < chapters.length ? `/${branchId}/${subjectSlug}/chapter-${chapterNum+1}` : null

  return (
    <div style={{ flex:1, background:T.bg, color:T.text, transition:'background .2s', fontFamily:"'Inter',system-ui,sans-serif" }}>
      {/* Progress bar */}
      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width:`${progress}%`, background:branch.color }} />
      </div>

      {/* Mobile left sidebar toggle */}
      <button onClick={() => setMobileLeft(true)} className="show-mobile"
        style={{ position:'fixed', bottom:20, left:16, zIndex:100, background:branch.color, color:'#fff', border:'none', borderRadius:'50%', width:44, height:44, fontSize:18, cursor:'pointer', boxShadow:'0 4px 12px rgba(0,0,0,.3)', display:'none' }}>
        ☰
      </button>

      <div style={{ display:'flex', maxWidth:'100%' }}>

        {/* LEFT SIDEBAR */}
        {/* Mobile overlay */}
        {mobileLeft && (
          <div className="show-mobile" style={{ position:'fixed', inset:0, zIndex:300, display:'flex' }}>
            <LeftSidebar T={T} branch={branch} subject={subject} chapterNum={chapterNum} chapters={chapters} allSubjects={allSubjects} branchId={branchId} subjectSlug={subjectSlug} activeSubject={activeSubject} setActiveSubject={setActiveSubject} />
            <div style={{ flex:1, background:'rgba(0,0,0,0.5)' }} onClick={() => setMobileLeft(false)} />
          </div>
        )}

        {/* Desktop sidebar */}
        <div className="hide-mobile" style={{ width:268, flexShrink:0, position:'sticky', top:54, height:'calc(100vh - 54px)', overflowY:'auto', borderRight:`1px solid ${T.border}`, background:T.bg2, transition:'background .2s' }}>
          <LeftSidebar T={T} branch={branch} subject={subject} chapterNum={chapterNum} chapters={chapters} allSubjects={allSubjects} branchId={branchId} subjectSlug={subjectSlug} activeSubject={activeSubject} setActiveSubject={setActiveSubject} />
        </div>

        {/* CENTER CONTENT */}
        <div style={{ flex:1, minWidth:0, padding:'clamp(20px,4vw,40px) clamp(16px,5vw,56px) 80px', maxWidth:780, background:T.bg, transition:'background .2s' }}>
          {/* Breadcrumb */}
          <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:T.muted, marginBottom:24, flexWrap:'wrap' }}>
            <Link href="/" style={{ transition:'color .12s' }} onMouseEnter={e=>e.target.style.color=branch.color} onMouseLeave={e=>e.target.style.color=T.muted}>Home</Link>
            <span style={{ color:T.border }}>›</span>
            <Link href={`/${branchId}`} style={{ transition:'color .12s' }} onMouseEnter={e=>e.target.style.color=branch.color} onMouseLeave={e=>e.target.style.color=T.muted}>{branch.short}</Link>
            <span style={{ color:T.border }}>›</span>
            <Link href={`/${branchId}/${subjectSlug}`} style={{ transition:'color .12s' }} onMouseEnter={e=>e.target.style.color=branch.color} onMouseLeave={e=>e.target.style.color=T.muted}>{subject}</Link>
            <span style={{ color:T.border }}>›</span>
            <span style={{ color:T.heading }}>{chapterName}</span>
          </div>

          {/* Tags */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:14 }}>
            {[
              { l:branch.short,            bg:`${branch.color}22`, tc:branch.color },
              { l:`Chapter ${chapterNum}`, bg:T.bg2,               tc:T.muted     },
              { l:`⏱ ${content.readTime}`, bg:T.bg2,               tc:T.muted     },
              { l:`${content.difficulty}`, bg:dark?'#2d2208':'#fefce8', tc: dark?'#d29922':'#92400e' },
              { l:'⭐ GATE Important',      bg:dark?'#1a2e1a':'#f0fdf4', tc: dark?'#3fb950':'#15803d' },
            ].map((t,i) => (
              <span key={i} style={{ background:t.bg, color:t.tc, padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700 }}>{t.l}</span>
            ))}
          </div>

          {/* Dark/Light toggle */}
          <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
            <button onClick={() => setDark(!dark)} style={{ background:T.bg2, border:`1px solid ${T.border}`, borderRadius:8, padding:'5px 12px', cursor:'pointer', color:T.muted, fontSize:13, display:'flex', alignItems:'center', gap:6, fontFamily:'inherit', transition:'all .15s' }}>
              <span>{dark ? '☀️' : '🌙'}</span>
              <span>{dark ? 'Light' : 'Dark'}</span>
            </button>
          </div>

          <h1 style={{ fontSize:'clamp(24px,4vw,32px)', fontWeight:800, color:T.heading, letterSpacing:'-0.8px', lineHeight:1.2, marginBottom:12, fontFamily:"'Inter',sans-serif" }}>
            {content.title}
          </h1>
          <p style={{ fontSize:16, color:T.muted, lineHeight:1.75, marginBottom:0 }}>{content.desc}</p>

          <hr style={{ border:'none', borderTop:`1px solid ${T.border}`, margin:'24px 0' }} />

          {/* Content blocks */}
          <div className="fade-up">
            {content.blocks.map((b, i) => <ContentBlock key={i} block={b} T={T} dark={dark} branchColor={branch.color} />)}
          </div>

          {/* Notes panel */}
          {notesOpen && (
            <div style={{ margin:'28px 0', background:T.bg2, border:`1px solid ${T.border}`, borderRadius:10, padding:18 }}>
              <div style={{ fontSize:14, fontWeight:700, color:T.heading, marginBottom:10 }}>📝 My Notes — {chapterName}</div>
              <textarea value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Write your notes here..."
                style={{ width:'100%', background:T.surface, border:`1px solid ${T.border}`, borderRadius:8, padding:12, fontFamily:'inherit', fontSize:14, color:T.text, resize:'none', minHeight:110, outline:'none', lineHeight:1.7 }} />
              <div style={{ display:'flex', justifyContent:'flex-end', gap:8, marginTop:10 }}>
                <button onClick={() => setNotesOpen(false)} style={ghostBtn(T)}>Close</button>
                <button style={{ ...ghostBtn(T), background:branch.color, color:'#fff', border:'none' }}>Save</button>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ marginTop:44, paddingTop:22, borderTop:`1px solid ${T.border}`, display:'flex', gap:8, flexWrap:'wrap' }}>
            <button onClick={() => setStarred(!starred)} style={{ ...actBtn(T), ...(starred ? { background:'#2d2208', borderColor:'#d29922', color:'#d29922' } : {}) }}>
              {starred ? '⭐' : '☆'} {starred ? 'Starred' : 'Star'}
            </button>
            <button onClick={() => setCompleted(!completed)} style={{ ...actBtn(T), ...(completed ? { background:dark?'#1a2e1a':'#f0fdf4', borderColor:'#3fb950', color:'#3fb950' } : {}) }}>
              {completed ? '✓ Done' : '○ Mark Complete'}
            </button>
            <button onClick={() => setNotesOpen(!notesOpen)} style={{ ...actBtn(T), ...(notesOpen ? { background:branch.color+'22', borderColor:branch.color, color:branch.color } : {}) }}>
              📝 Notes
            </button>
          </div>

          {/* Prev / Next */}
          <div style={{ marginTop:20, display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
            {prevHref ? (
              <Link href={prevHref}>
                <div style={{ border:`1px solid ${T.border}`, borderRadius:10, padding:'14px 16px', cursor:'pointer', background:T.surface, transition:'all .15s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = branch.color; e.currentTarget.style.background = branch.color+'18' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.surface }}>
                  <div style={{ fontSize:11, color:T.muted, marginBottom:4 }}>← Previous</div>
                  <div style={{ fontSize:13, fontWeight:700, color:T.heading }}>{chapters[chapterNum-2]}</div>
                  <div style={{ fontSize:11, color:T.muted, marginTop:2 }}>Chapter {chapterNum-1}</div>
                </div>
              </Link>
            ) : <div />}

            {nextHref ? (
              <Link href={nextHref}>
                <div style={{ border:`1px solid ${branch.color}`, borderRadius:10, padding:'14px 16px', cursor:'pointer', background:branch.color+'18', textAlign:'right', transition:'all .15s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = branch.color; e.currentTarget.querySelectorAll('div').forEach(d => d.style.color='#fff') }}
                  onMouseLeave={e => { e.currentTarget.style.background = branch.color+'18'; e.currentTarget.querySelectorAll('div').forEach((d,i) => d.style.color = i===0?branch.color:i===1?T.heading:T.muted) }}>
                  <div style={{ fontSize:11, color:branch.color, marginBottom:4 }}>Next →</div>
                  <div style={{ fontSize:13, fontWeight:700, color:T.heading }}>{chapters[chapterNum]}</div>
                  <div style={{ fontSize:11, color:T.muted, marginTop:2 }}>Chapter {chapterNum+1}</div>
                </div>
              </Link>
            ) : <div />}
          </div>
        </div>

        {/* RIGHT SIDEBAR — TOC */}
        <div className="hide-mobile" style={{ width:210, flexShrink:0, position:'sticky', top:54, height:'calc(100vh - 54px)', overflowY:'auto', borderLeft:`1px solid ${T.border}`, padding:'24px 14px', background:T.bg2, transition:'background .2s' }}>
          <div style={{ fontSize:11, fontWeight:700, color:T.muted, textTransform:'uppercase', letterSpacing:'.08em', marginBottom:12 }}>On this page</div>
          {content.toc.map(t => (
            <a key={t} href={`#${t.toLowerCase().replace(/\s+/g,'-')}`}
              style={{ display:'block', padding:'5px 12px', fontSize:12.5, color:T.muted, borderLeft:'2px solid transparent', lineHeight:1.5, transition:'all .12s', textDecoration:'none' }}
              onMouseEnter={e => { e.target.style.color = T.heading; e.target.style.borderLeftColor = T.border }}
              onMouseLeave={e => { e.target.style.color = T.muted; e.target.style.borderLeftColor = 'transparent' }}>
              {t}
            </a>
          ))}
          <div style={{ marginTop:20, paddingTop:16, borderTop:`1px solid ${T.border}` }}>
            <div style={{ fontSize:11, fontWeight:700, color:T.muted, textTransform:'uppercase', letterSpacing:'.08em', marginBottom:10 }}>Quick Actions</div>
            {[['∑','Formulas'],['📋','PYQs']].map(([ic,lb],i) => (
              <button key={i} style={{ width:'100%', display:'flex', alignItems:'center', gap:7, padding:'7px 10px', background:'none', border:`1px solid ${T.border}`, borderRadius:6, color:T.muted, fontSize:12, cursor:'pointer', fontFamily:'inherit', marginBottom:6, transition:'all .12s', textAlign:'left' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = branch.color; e.currentTarget.style.color = branch.color }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.muted }}>
                {ic} {lb}
              </button>
            ))}
          </div>
          {/* Reading progress */}
          <div style={{ marginTop:16, paddingTop:14, borderTop:`1px solid ${T.border}` }}>
            <div style={{ fontSize:11, color:T.muted, marginBottom:6 }}>Reading Progress</div>
            <div style={{ height:3, background:T.border, borderRadius:2 }}>
              <div style={{ height:'100%', width:`${progress}%`, background:branch.color, borderRadius:2, transition:'width .15s' }} />
            </div>
            <div style={{ fontSize:11, color:branch.color, marginTop:4, fontWeight:700 }}>{progress}%</div>
          </div>
        </div>
      </div>

      {/* Celebration modal */}
      {showCeleb && (
        <div style={{ position:'fixed', inset:0, zIndex:1000, display:'flex', alignItems:'flex-end', justifyContent:'center', paddingBottom:32, pointerEvents:'none' }}>
          <div className="celeb-card" style={{ pointerEvents:'all', background:T.bg2, border:`2px solid ${branch.color}`, borderRadius:20, padding:'28px 32px', textAlign:'center', maxWidth:380, width:'92%', boxShadow:`0 0 0 1px ${T.border}, 0 24px 80px rgba(0,0,0,.5), 0 0 40px ${branch.color}30`, position:'relative' }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:4, borderRadius:'20px 20px 0 0', background:`linear-gradient(90deg,${branch.color},#a371f7,#3fb950)` }} />
            <button onClick={() => setShowCeleb(false)} style={{ position:'absolute', top:12, right:14, background:'none', border:'none', color:T.muted, fontSize:18, cursor:'pointer' }}>✕</button>
            <div className="trophy-anim" style={{ fontSize:52, marginBottom:10, display:'inline-block' }}>🏆</div>
            <h2 style={{ fontSize:20, fontWeight:900, color:T.heading, marginBottom:6 }}>Chapter Complete! 🎉</h2>
            <p style={{ fontSize:14, color:T.muted, lineHeight:1.7, marginBottom:18 }}>
              You finished <strong style={{ color:branch.color }}>{chapterName}</strong>.<br/>Keep the momentum! 💪
            </p>
            <div style={{ display:'flex', gap:8 }}>
              {nextHref ? (
                <Link href={nextHref} style={{ flex:1 }}>
                  <button style={{ width:'100%', background:branch.color, color:'#fff', border:'none', borderRadius:8, padding:10, fontWeight:700, fontSize:13, cursor:'pointer', fontFamily:'inherit' }}>
                    Next: Ch {chapterNum+1} →
                  </button>
                </Link>
              ) : (
                <button style={{ flex:1, background:branch.color, color:'#fff', border:'none', borderRadius:8, padding:10, fontWeight:700, fontSize:13, cursor:'pointer', fontFamily:'inherit' }}>
                  🏅 Subject Complete!
                </button>
              )}
              <button onClick={() => setShowCeleb(false)} style={{ padding:'10px 14px', background:'none', border:`1px solid ${T.border}`, borderRadius:8, color:T.muted, fontSize:13, cursor:'pointer', fontFamily:'inherit' }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Left Sidebar ────────────────────────────────────────────────────────────
function LeftSidebar({ T, branch, subject, chapterNum, chapters, allSubjects, branchId, subjectSlug, activeSubject, setActiveSubject }) {
  return (
    <div style={{ width:268, background:T.bg2, minHeight:'100%' }}>
      {/* Branch header */}
      <div style={{ padding:'13px 14px 11px', borderBottom:`1px solid ${T.border}`, display:'flex', alignItems:'center', gap:9, background:`${branch.color}18` }}>
        <span style={{ fontSize:22 }}>{branch.icon}</span>
        <div>
          <div style={{ fontSize:13, fontWeight:800, color:T.heading }}>{branch.name}</div>
          <div style={{ fontSize:10, color:T.muted }}>{allSubjects.length} subjects</div>
        </div>
      </div>

      {/* Subjects + chapters */}
      <div style={{ padding:'10px 8px' }}>
        {allSubjects.map((sub, si) => {
          const isActive = sub === subject
          const slug = slugify(sub)
          return (
            <div key={si} style={{ marginBottom:2 }}>
              {/* Subject row */}
              <div onClick={() => setActiveSubject(sub)}
                style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 10px', borderRadius:6, cursor:'pointer', background: isActive ? `${branch.color}18` : 'transparent', transition:'all .12s' }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = T.bg3 }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}>
                <span style={{ fontSize:12.5, fontWeight: isActive ? 700 : 500, color: isActive ? branch.color : T.text, flex:1, lineHeight:1.35 }}>{sub}</span>
                <span style={{ fontSize:15, color: isActive ? branch.color : T.muted, fontWeight:700, transition:'transform .2s', display:'inline-block', transform: isActive ? 'rotate(90deg)' : 'none' }}>›</span>
              </div>

              {/* Chapters under active subject */}
              {isActive && (
                <div style={{ marginLeft:12, borderLeft:`2px solid ${branch.color}25`, paddingLeft:8, marginTop:2, marginBottom:4 }}>
                  {chapters.map((ch, ci) => {
                    const isActiveCh = chapterNum === ci + 1
                    return (
                      <Link key={ci} href={`/${branchId}/${slug}/chapter-${ci+1}`}>
                        <div style={{ display:'flex', alignItems:'flex-start', gap:8, padding:'6px 8px', borderRadius:5, cursor:'pointer', background: isActiveCh ? `${branch.color}18` : 'transparent', transition:'background .12s' }}
                          onMouseEnter={e => { if (!isActiveCh) e.currentTarget.style.background = T.bg3 }}
                          onMouseLeave={e => { if (!isActiveCh) e.currentTarget.style.background = isActiveCh ? `${branch.color}18` : 'transparent' }}>
                          <span style={{ width:15, height:15, borderRadius:'50%', border:`1.5px solid ${isActiveCh ? branch.color : T.border}`, background: isActiveCh ? branch.color : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', fontSize:7, color:'white', fontWeight:900, flexShrink:0, marginTop:4 }}>
                            {isActiveCh ? '●' : ''}
                          </span>
                          <div style={{ flex:1, minWidth:0 }}>
                            <div style={{ fontSize:9, color: isActiveCh ? branch.color : T.muted, fontWeight:700, textTransform:'uppercase', letterSpacing:'.05em', marginBottom:1 }}>Chapter {ci+1}</div>
                            <div style={{ fontSize:12, color: isActiveCh ? branch.color : T.text, fontWeight: isActiveCh ? 600 : 400, lineHeight:1.35 }}>{ch}</div>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Content Block Renderer ───────────────────────────────────────────────────
function ContentBlock({ block, T, dark, branchColor }) {
  const calloutStyles = {
    info:    dark ? { bg:'#1c2d42', border:'#2f81f7', tc:'#79c0ff' } : { bg:'#eff6ff', border:'#0f62fe', tc:'#1d4ed8' },
    warning: dark ? { bg:'#2d2208', border:'#d29922', tc:'#e3b341' } : { bg:'#fefce8', border:'#ca8a04', tc:'#92400e' },
    gate:    dark ? { bg:'#1a2e1a', border:'#3fb950', tc:'#56d364' } : { bg:'#f0fdf4', border:'#16a34a', tc:'#15803d' },
  }

  switch (block.type) {
    case 'h2': return (
      <h2 id={block.text.toLowerCase().replace(/\s+/g,'-')} style={{ fontSize:22, fontWeight:700, color:T.heading, margin:'40px 0 16px', paddingBottom:12, borderBottom:`1px solid ${T.border}`, lineHeight:1.3, letterSpacing:'-0.3px', scrollMarginTop:72 }}>
        {block.text}
      </h2>
    )
    case 'para': return (
      <p style={{ fontSize:16, lineHeight:1.85, color:T.para, marginBottom:20 }}>
        <RichText text={block.text} T={T} />
      </p>
    )
    case 'formula': return (
      <div style={{ margin:'20px 0' }}>
        {block.label && <div style={{ fontSize:11, fontWeight:700, color:branchColor, textTransform:'uppercase', letterSpacing:'.07em', marginBottom:8 }}>{block.label}</div>}
        <div style={{ background: block.secondary ? T.bg2 : (dark?'#1c2d42':'#eff6ff'), border:`1.5px solid ${block.secondary ? T.border : branchColor}`, borderLeft:`4px solid ${branchColor}`, borderRadius:'0 8px 8px 0', padding:'15px 22px', fontFamily:"'JetBrains Mono',monospace", fontSize:15, color:T.heading, lineHeight:1.9, overflowX:'auto' }}>
          {block.text}
        </div>
      </div>
    )
    case 'callout': {
      const s = calloutStyles[block.variant] || calloutStyles.info
      return (
        <div style={{ background:s.bg, borderLeft:`3px solid ${s.border}`, borderRadius:'0 8px 8px 0', padding:'14px 18px', margin:'20px 0', border:`1px solid ${s.border}20` }}>
          <div style={{ display:'flex', gap:7, alignItems:'center', marginBottom:6 }}>
            <span style={{ fontSize:15 }}>{block.icon}</span>
            <span style={{ fontSize:11, fontWeight:700, color:s.tc, textTransform:'uppercase', letterSpacing:'.07em' }}>{block.label}</span>
          </div>
          <div style={{ fontSize:15, color:T.para, lineHeight:1.8 }}><RichText text={block.text} T={T} /></div>
        </div>
      )
    }
    case 'table': return (
      <div style={{ margin:'20px 0', border:`1px solid ${T.border}`, borderRadius:8, overflow:'hidden', overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14.5 }}>
          <thead>
            <tr style={{ background:T.bg2 }}>
              {block.headers.map((h,i) => <th key={i} style={{ padding:'10px 16px', textAlign:'left', fontSize:12, fontWeight:600, color:T.muted, borderBottom:`1px solid ${T.border}` }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, ri) => (
              <tr key={ri} style={{ borderBottom: ri<block.rows.length-1 ? `1px solid ${T.border}` : 'none' }}
                onMouseEnter={e => e.currentTarget.style.background = T.bg2}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                {row.map((cell, ci) => <td key={ci} style={{ padding:'11px 16px', color: ci===0 ? T.heading : ci===1 ? branchColor : T.muted, fontFamily: ci>=1 ? "'JetBrains Mono',monospace" : 'inherit', fontSize: ci>=1 ? 13 : 14.5, fontWeight: ci===0 ? 600 : 400, lineHeight:1.5 }}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
    case 'tips': return (
      <div style={{ display:'flex', flexDirection:'column', gap:10, margin:'16px 0' }}>
        {block.items.map((item, i) => (
          <div key={i} style={{ display:'flex', gap:12, background:T.surface, border:`1px solid ${T.border}`, borderRadius:8, padding:'12px 16px', alignItems:'flex-start' }}>
            <span style={{ background:dark?'#1c2d42':'#eff6ff', color:branchColor, padding:'3px 10px', borderRadius:5, fontSize:11, fontWeight:700, flexShrink:0, whiteSpace:'nowrap' }}>{item.label}</span>
            <span style={{ fontSize:15, color:T.para, lineHeight:1.75 }}>{item.tip}</span>
          </div>
        ))}
      </div>
    )
    default: return null
  }
}

function RichText({ text, T }) {
  const regex = /(\*\*(.+?)\*\*|`(.+?)`)/g
  const parts = []; let lastIdx=0, match, key=0
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) parts.push(<span key={key++}>{text.slice(lastIdx, match.index)}</span>)
    if (match[0].startsWith('**'))
      parts.push(<strong key={key++} style={{ color:T.heading, fontWeight:700 }}>{match[2]}</strong>)
    else
      parts.push(<code key={key++} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'0.87em', background:T.bg2, border:`1px solid ${T.border}`, padding:'1px 5px', borderRadius:4, color:'#2f81f7' }}>{match[3]}</code>)
    lastIdx = match.index + match[0].length
  }
  if (lastIdx < text.length) parts.push(<span key={key++}>{text.slice(lastIdx)}</span>)
  return <>{parts}</>
}

const actBtn = (T) => ({ display:'inline-flex', alignItems:'center', gap:6, padding:'7px 14px', borderRadius:6, border:`1px solid ${T.border}`, background:T.surface, color:T.muted, fontSize:13, fontWeight:500, cursor:'pointer', transition:'all .15s', fontFamily:'inherit' })
const ghostBtn = (T) => ({ background:'transparent', color:T.muted, border:`1px solid ${T.border}`, padding:'6px 14px', borderRadius:6, cursor:'pointer', fontSize:12, fontFamily:'inherit' })
