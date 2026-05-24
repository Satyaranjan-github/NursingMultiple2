import { useEffect, useState } from "react";

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
export function Navbar({ page, setPage }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 70);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const nav = (p) => { setPage(p); setMenuOpen(false); };

    const navItems = [
        { key: "home", label: "Home" },
        { key: "about", label: "About Us" },
        { key: "courses", label: "Courses" },
        { key: "gallery", label: "Gallery" },
        { key: "contact", label: "Contact" },
    ];

    return (
        <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: scrolled ? "rgba(6,34,34,0.96)" : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", transition: "all 0.4s ease", boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.22)" : "none" }}>
            <div style={{ maxWidth: 1240, margin: "0 auto", padding: scrolled ? "12px 28px" : "22px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "padding 0.4s" }}>
                {/* Logo */}
                <div onClick={() => nav("home")} style={{ display: "flex", alignItems: "center", gap: 13, cursor: "pointer" }}>
                    <div style={{ width: 46, height: 46, background: "linear-gradient(135deg,#c9a84c,#e8c96a)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>✚</div>
                    <div>
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 19, fontWeight: 700, color: "white", lineHeight: 1 }}>Florence Nightingale</div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", letterSpacing: 2.5, textTransform: "uppercase", marginTop: 2 }}>Nursing College</div>
                    </div>
                </div>

                {/* Desktop Nav */}
                <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 34 }}>
                    {navItems.map(item => (
                        <button key={item.key} onClick={() => nav(item.key)} className={`nav-btn ${page === item.key ? "active" : ""}`}
                            style={{ background: "none", border: "none", color: page === item.key ? "#c9a84c" : "rgba(255,255,255,0.9)", fontSize: 15, fontWeight: page === item.key ? 600 : 400, transition: "color 0.25s" }}>
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button onClick={() => setMenuOpen(!menuOpen)} className="nav-mobile-btn" style={{ display: "none", background: "none", border: "none", color: "white", fontSize: 26, lineHeight: 1 }}>
                    {menuOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div style={{ background: "rgba(6,34,34,0.98)", padding: "12px 28px 24px" }}>
                    {navItems.map(item => (
                        <button key={item.key} onClick={() => nav(item.key)} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: page === item.key ? "#c9a84c" : "rgba(255,255,255,0.88)", fontSize: 16, fontWeight: 600, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                            {item.label}
                        </button>
                    ))}
                    <button onClick={() => nav("contact")} className="btn-gold" style={{ marginTop: 16, padding: "13px 28px", fontSize: 14, width: "100%" }}>Apply Now</button>
                </div>
            )}
        </nav>
    );
}