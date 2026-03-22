import Link from 'next/link'
import { BRANCHES } from '../../data'
import NavClient from './NavClient'

export default function Navbar() {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(13,17,23,0.92)', backdropFilter: 'blur(14px)',
      borderBottom: '1px solid #30363d', height: 54,
      display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12,
    }}>
      {/* Logo */}
      <Link href="/" style={{ display:'flex', alignItems:'center', gap:8, marginRight:8 }}>
        <div style={{ width:28, height:28, background:'#2f81f7', borderRadius:7, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:14 }}>Q</div>
        <span style={{ fontWeight:800, fontSize:16, color:'#f0f6fc', letterSpacing:'-0.4px' }}>QuickRevise</span>
      </Link>

      {/* Nav items with dropdowns — client component */}
      <NavClient branches={BRANCHES} />
    </nav>
  )
}
