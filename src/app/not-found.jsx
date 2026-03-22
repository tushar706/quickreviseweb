import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ minHeight:'100vh', background:'#0d1117', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:24, fontFamily:"'Inter',system-ui,sans-serif" }}>
      <div style={{ fontSize:64, marginBottom:20 }}>🔍</div>
      <h1 style={{ fontSize:32, fontWeight:800, color:'#f0f6fc', marginBottom:10 }}>Page Not Found</h1>
      <p style={{ fontSize:16, color:'#7d8590', marginBottom:28 }}>The chapter or subject you are looking for does not exist.</p>
      <Link href="/">
        <button style={{ background:'#2f81f7', color:'#fff', border:'none', padding:'10px 24px', borderRadius:8, fontSize:14, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
          ← Back to Home
        </button>
      </Link>
    </div>
  )
}
