'use client'
import Link from 'next/link'
import { BRANCHES } from '../../data'

export default function Footer() {
  return (
    <footer style={{ borderTop:'1px solid #30363d', padding:'32px 24px 24px', background:'#161b22' }}>
      <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:24 }}>
        <div style={{ maxWidth:260 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
            <div style={{ width:24, height:24, background:'#2f81f7', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:12 }}>Q</div>
            <span style={{ fontWeight:800, fontSize:15, color:'#f0f6fc' }}>QuickRevise</span>
          </div>
          <p style={{ fontSize:13, color:'#7d8590', lineHeight:1.7 }}>
            Free engineering notes for GATE, ESE & JE aspirants. Concept notes · Formulas · PYQs.
          </p>
        </div>

        <div style={{ display:'flex', gap:48, flexWrap:'wrap' }}>
          <FooterCol title="Branches" items={BRANCHES.map(b => ({ label: b.short, href: `/${b.id}` }))} />
          <FooterCol title="Exams"    items={[{label:'GATE 2026',href:'/'},{label:'ESE 2026',href:'/'},{label:'SSC JE',href:'/'},{label:'ISRO',href:'/'},{label:'BARC',href:'/'}]} />
          <FooterCol title="Links"    items={[{label:'About',href:'/'},{label:'Contact',href:'/'},{label:'Privacy Policy',href:'/'},{label:'Terms',href:'/'}]} />
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:'20px auto 0', paddingTop:16, borderTop:'1px solid #30363d', display:'flex', justifyContent:'space-between', fontSize:12, color:'#7d8590', flexWrap:'wrap', gap:8 }}>
        <span>© 2026 QuickRevise. All rights reserved.</span>
        <span>Made with ❤️ for engineering aspirants across India</span>
      </div>
    </footer>
  )
}

function FooterCol({ title, items }) {
  return (
    <div>
      <div style={{ fontSize:11, fontWeight:700, color:'#f0f6fc', textTransform:'uppercase', letterSpacing:'.06em', marginBottom:10 }}>{title}</div>
      {items.map((item, i) => (
        <Link key={i} href={item.href} style={{ display:'block', fontSize:13, color:'#7d8590', marginBottom:6, transition:'color .12s' }}
          onMouseEnter={e => e.currentTarget.style.color = '#2f81f7'}
          onMouseLeave={e => e.currentTarget.style.color = '#7d8590'}>
          {item.label}
        </Link>
      ))}
    </div>
  )
}
