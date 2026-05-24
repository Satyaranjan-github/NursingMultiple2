// ─── REUSABLE SECTION HEADER ────────────────────────────────────────────────
export function SectionHeader({ tag, title, subtitle, light = false, center = true }) {
    return (
        <div style={{ textAlign: center ? "center" : "left", marginBottom: 52 }}>
            {tag && <div className="tag-badge" style={{ marginBottom: 14, ...(light && { background: "rgba(255,255,255,0.15)", color: "#e8c96a", border: "1px solid rgba(255,255,255,0.25)" }) }}>{tag}</div>}
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: "clamp(30px,4vw,46px)", fontWeight: 700, color: light ? "white" : "#062222", lineHeight: 1.2, marginBottom: 16 }}>{title}</h2>
            {subtitle && <p style={{ fontSize: 16, color: light ? "rgba(255,255,255,0.78)" : "#4d6b6b", maxWidth: 620, margin: center ? "0 auto" : "0", lineHeight: 1.8 }}>{subtitle}</p>}
            <div className="section-divider" style={{ marginTop: 20, ...(center && { margin: "20px auto 0" }) }} />
        </div>
    );
}