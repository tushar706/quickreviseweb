'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

const NAV_ITEMS = (branches) => [
  {
    label: 'Branches',
    items: branches.map(b => ({ label: `${b.icon} ${b.name}`, href: `/${b.id}` }))
  },
  {
    label: 'GATE',
    items: branches.map(b => ({ label: `${b.icon} GATE ${b.short}`, href: `/${b.id}` }))
  },
  {
    label: 'ESE',
    items: branches.filter(b => ['ece','ee','me','ce'].includes(b.id)).map(b => ({ label: `${b.icon} ESE ${b.short}`, href: `/${b.id}` }))
  },
  {
    label: 'JE',
    items: branches.filter(b => ['ee','me','ce'].includes(b.id)).map(b => ({ label: `${b.icon} JE ${b.short}`, href: `/${b.id}` }))
  },
]

export default function NavClient({ branches }) {
  const [open,        setOpen]        = useState(null)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const navRef = useRef(null)
  const items  = NAV_ITEMS(branches)

  useEffect(() => {
    const h = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(null) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <>
      {/* Desktop nav */}
      <div ref={navRef} className="hide-mobile" style={{ display:'flex', alignItems:'center', gap:4, flex:1 }}>
        {items.map(item => (
          <div key={item.label} style={{ position:'relative' }}>
            <button
              onClick={() => setOpen(open === item.label ? null : item.label)}
              style={{ background:'none', border:'none', color: open===item.label ? '#2f81f7' : '#7d8590', cursor:'pointer', fontSize:14, fontWeight:500, padding:'4px 8px', borderRadius:5, display:'flex', alignItems:'center', gap:4, fontFamily:'inherit', transition:'color .12s' }}>
              {item.label}
              <span style={{ fontSize:10, transition:'transform .15s', display:'inline-block', transform: open===item.label ? 'rotate(180deg)' : 'none' }}>▾</span>
            </button>

            {open === item.label && (
              <div style={{ position:'absolute', top:'calc(100% + 10px)', left:0, background:'#161b22', border:'1px solid #30363d', borderRadius:10, boxShadow:'0 8px 32px rgba(0,0,0,.4)', padding:6, minWidth:220, zIndex:300, animation:'fadeUp .15s ease forwards' }}>
                {item.items.map((d, i) => (
                  <Link key={i} href={d.href} onClick={() => setOpen(null)}
                    style={{ display:'block', padding:'8px 14px', fontSize:13, color:'#e6edf3', borderRadius:5, transition:'background .1s' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#21262d'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    {d.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile menu button */}
      <button className="show-mobile" onClick={() => setMobileOpen(true)}
        style={{ marginLeft:'auto', background:'none', border:'1px solid #30363d', borderRadius:6, color:'#7d8590', padding:'6px 10px', cursor:'pointer', fontSize:16 }}>
        ☰
      </button>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="show-mobile" style={{ position:'fixed', inset:0, zIndex:400 }}>
          <div style={{ width:260, background:'#161b22', borderRight:'1px solid #30363d', height:'100%', overflow:'auto', padding:16 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
              <span style={{ fontWeight:800, fontSize:16, color:'#f0f6fc' }}>QuickRevise</span>
              <button onClick={() => setMobileOpen(false)} style={{ background:'none', border:'none', color:'#7d8590', fontSize:20, cursor:'pointer' }}>✕</button>
            </div>
            {branches.map(b => (
              <Link key={b.id} href={`/${b.id}`} onClick={() => setMobileOpen(false)}
                style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:8, color:'#e6edf3', fontSize:14, marginBottom:4 }}
                onMouseEnter={e => e.currentTarget.style.background = '#21262d'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <span>{b.icon}</span>
                <span>{b.name}</span>
              </Link>
            ))}
          </div>
          <div style={{ flex:1, background:'rgba(0,0,0,0.5)' }} onClick={() => setMobileOpen(false)} />
        </div>
      )}
    </>
  )
}
