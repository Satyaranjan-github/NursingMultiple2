// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────
export function GlobalStyles() {
    return (
        <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { font-family: 'DM Sans', sans-serif; background: #fafefe; }
      h1,h2,h3,h4 { font-family: 'Cormorant Garamond', Georgia, serif; }
      img { display: block; }
      button { cursor: pointer; font-family: 'DM Sans', sans-serif; }
      input, select, textarea { font-family: 'DM Sans', sans-serif; }
 
      @keyframes fadeInUp { from { opacity:0; transform:translateY(36px); } to { opacity:1; transform:translateY(0); } }
      @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      @keyframes slideLeft { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
      @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
      @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-12px); } }
      @keyframes shimmer { 0% { opacity:0.4; } 50% { opacity:1; } 100% { opacity:0.4; } }
 
      .anim-1 { animation: fadeInUp 0.7s ease 0.15s both; }
      .anim-2 { animation: fadeInUp 0.7s ease 0.35s both; }
      .anim-3 { animation: fadeInUp 0.7s ease 0.55s both; }
      .anim-4 { animation: fadeInUp 0.7s ease 0.75s both; }
      .anim-5 { animation: fadeInUp 0.7s ease 0.95s both; }
      .anim-6 { animation: fadeInUp 0.7s ease 1.15s both; }
      .fade-in { animation: fadeIn 0.5s ease both; }
 
      .course-card { transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease; }
      .course-card:hover { transform: translateY(-14px) scale(1.01); box-shadow: 0 28px 56px rgba(13,115,119,0.22) !important; }
      .course-card:hover .card-img { transform: scale(1.08); }
      .card-img { transition: transform 0.5s ease; }
 
      .fac-card { transition: transform 0.3s ease, box-shadow 0.3s ease; overflow: hidden; }
      .fac-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,0.13) !important; }
      .fac-card:hover .fac-img { transform: scale(1.1); }
      .fac-img { transition: transform 0.5s ease; }
 
      .nav-btn { position: relative; padding-bottom: 3px; }
      .nav-btn::after { content:''; position:absolute; bottom:0; left:0; width:0; height:2px; background:#c9a84c; border-radius:1px; transition:width 0.3s ease; }
      .nav-btn:hover::after, .nav-btn.active::after { width:100%; }
 
      .input-field { width:100%; padding:13px 15px; border:1.5px solid #dde8e8; border-radius:9px; font-size:15px; color:#0a2e2e; outline:none; transition:border-color 0.3s, box-shadow 0.3s; background:white; }
      .input-field:focus { border-color:#0d7377; box-shadow:0 0 0 3px rgba(13,115,119,0.12); }
 
      .btn-primary { background:linear-gradient(135deg,#0d7377,#083d40); color:white; border:none; border-radius:9px; font-weight:600; font-family:'DM Sans',sans-serif; transition:transform 0.2s, box-shadow 0.2s; letter-spacing:0.3px; }
      .btn-primary:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(13,115,119,0.35); }
      .btn-gold { background:linear-gradient(135deg,#c9a84c,#e8c96a); color:#0a2e2e; border:none; border-radius:9px; font-weight:700; font-family:'DM Sans',sans-serif; transition:transform 0.2s, box-shadow 0.2s; }
      .btn-gold:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(201,168,76,0.45); }
      .btn-outline { background:transparent; color:white; border:2px solid rgba(255,255,255,0.45); border-radius:9px; font-weight:600; font-family:'DM Sans',sans-serif; transition:background 0.2s, border-color 0.2s; }
      .btn-outline:hover { background:rgba(255,255,255,0.1); border-color:rgba(255,255,255,0.7); }
 
      .section-divider { width:54px; height:3px; background:linear-gradient(90deg,#c9a84c,#e8d07a); border-radius:2px; }
      .tag-badge { display:inline-block; background:rgba(201,168,76,0.15); color:#8a6a1a; border:1px solid rgba(201,168,76,0.35); padding:4px 16px; border-radius:20px; font-size:11.5px; font-weight:600; letter-spacing:1.8px; text-transform:uppercase; }
 
      ::-webkit-scrollbar { width:6px; }
      ::-webkit-scrollbar-track { background:#f0f5f5; }
      ::-webkit-scrollbar-thumb { background:#0d7377; border-radius:3px; }
 
      @media (max-width: 768px) {
        .two-col { grid-template-columns: 1fr !important; }
        .three-col { grid-template-columns: 1fr !important; }
        .contact-grid { grid-template-columns: 1fr !important; }
        .hero-title { font-size: clamp(34px, 9vw, 64px) !important; }
        .stats-row { grid-template-columns: repeat(2, 1fr) !important; }
        .nav-desktop { display: none !important; }
        .nav-mobile-btn { display: block !important; }
      }
    `}</style>
    );
}