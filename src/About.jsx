import { SectionHeader } from "./SectionHeader";

const IMG = {
    heroBg: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1920&q=80",
    aboutHero: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&q=80",
    coursesHero: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1920&q=80",
    contactBg: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1920&q=80",
    aboutSnip: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80",
    aboutStory: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    hostel: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80",
    library: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=80",
    lab: "https://images.unsplash.com/photo-1582560469781-1c1b6ef40e8f?w=600&q=80",
    food: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600&q=80",
    sports: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    clinic: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80",
    p1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    p2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    p3: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    c1: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80",
    c2: "https://images.unsplash.com/photo-1576765608622-067973a79f53?w=800&q=80",
    c3: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80",
    c4: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80",
};

// ─── ABOUT PAGE ──────────────────────────────────────────────────────────────
export function About() {
    return (
        <>
            {/* Hero */}
            <section style={{ minHeight: "62vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMG.aboutHero})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.4)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(4,18,18,0.7) 0%,rgba(13,115,119,0.45) 100%)" }} />
                <div style={{ position: "relative", zIndex: 1, padding: "140px 28px 80px", maxWidth: 780 }}>
                    <div className="anim-1" style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2.8, color: "#e8c96a", textTransform: "uppercase", marginBottom: 16 }}>Home / About Us</div>
                    <h1 className="anim-2" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(38px,6vw,64px)", fontWeight: 900, color: "white", marginBottom: 20, lineHeight: 1.1 }}>About Our College</h1>
                    <p className="anim-3" style={{ fontSize: 18, color: "rgba(255,255,255,0.82)", lineHeight: 1.8, maxWidth: 600, margin: "0 auto" }}>A legacy of excellence in nursing education, compassion, and healthcare leadership since 1998.</p>
                </div>
            </section>

            {/* Story */}
            <section style={{ padding: "90px 28px", background: "#f5fbfb" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 68, alignItems: "center" }} className="two-col">
                    <div>
                        <div className="tag-badge" style={{ marginBottom: 14 }}>Our Story</div>
                        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(26px,3.2vw,40px)", fontWeight: 700, color: "#062222", margin: "12px 0 16px", lineHeight: 1.2 }}>A Quarter Century of Nursing Excellence</h2>
                        <div className="section-divider" style={{ marginBottom: 22 }} />
                        <p style={{ fontSize: 15.5, color: "#4d6b6b", lineHeight: 1.9, marginBottom: 16 }}>Florence Nightingale Nursing College was established in 1998 with a singular vision — to create nursing professionals who combine medical expertise with genuine human compassion. Named after the mother of modern nursing, our college embodies her spirit of dedication and service.</p>
                        <p style={{ fontSize: 15.5, color: "#4d6b6b", lineHeight: 1.9, marginBottom: 16 }}>Over 25 years, we have grown into one of Odisha's most respected nursing colleges, with over 5,000 alumni serving in hospitals across India and abroad.</p>
                        <p style={{ fontSize: 15.5, color: "#4d6b6b", lineHeight: 1.9 }}>Affiliated to Odisha State Health University and approved by the Indian Nursing Council (INC) and Odisha Nursing Council (ONC), our programs meet the highest national standards of nursing education.</p>
                    </div>
                    <div style={{ position: "relative" }}>
                        <img src={IMG.aboutStory} alt="Our Story" style={{ width: "100%", height: 440, objectFit: "cover", borderRadius: 18, boxShadow: "0 22px 60px rgba(0,0,0,0.13)" }} />
                        <div style={{ position: "absolute", bottom: -18, left: -18, background: "linear-gradient(135deg,#062222,#0d7377)", borderRadius: 14, padding: "16px 22px" }}>
                            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 900, color: "#e8c96a" }}>Est. 1998</div>
                            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", letterSpacing: 2 }}>LEGACY OF EXCELLENCE</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section style={{ padding: "90px 28px", background: "white" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <SectionHeader tag="Our Purpose" title="Mission & Vision" subtitle="The guiding principles that shape everything we do at FNNC." />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="two-col">
                        {[
                            { icon: "🎯", title: "Our Mission", color: "#0d7377", text: "To provide quality nursing education that prepares students to deliver safe, ethical, and evidence-based nursing care; to foster a culture of lifelong learning, compassion, and professional excellence; and to serve society through skilled nursing practice and community engagement." },
                            { icon: "🌟", title: "Our Vision", color: "#c9a84c", text: "To be the premier nursing institution in Eastern India, recognized for producing nursing leaders who transform healthcare delivery through innovation, compassion, and excellence — and to meaningfully contribute to the health and well-being of communities across India and beyond." },
                        ].map((item, i) => (
                            <div key={i} style={{ background: `linear-gradient(160deg,${item.color}08,${item.color}14)`, border: `2px solid ${item.color}22`, borderRadius: 18, padding: "40px 36px" }}>
                                <div style={{ fontSize: 38, marginBottom: 16 }}>{item.icon}</div>
                                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#062222", marginBottom: 16 }}>{item.title}</h3>
                                <p style={{ fontSize: 15.5, color: "#4d6b6b", lineHeight: 1.9 }}>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section style={{ padding: "90px 28px", background: "#f5fbfb" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <SectionHeader tag="What We Stand For" title="Our Core Values" />
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 24 }}>
                        {[
                            { icon: "💙", title: "Compassion", desc: "Treating every patient and student with empathy, dignity, and genuine human kindness." },
                            { icon: "⚖️", title: "Integrity", desc: "Upholding the highest standards of ethical conduct and honesty in all our endeavors." },
                            { icon: "🔬", title: "Excellence", desc: "Continuously striving for the best outcomes in both education and clinical practice." },
                            { icon: "🤝", title: "Teamwork", desc: "Fostering collaboration among students, faculty, and multidisciplinary healthcare teams." },
                            { icon: "🌱", title: "Growth", desc: "Encouraging lifelong learning, curiosity, and continuous professional development." },
                            { icon: "🌍", title: "Service", desc: "Committing wholeheartedly to the health and well-being of the communities we serve." },
                        ].map((v, i) => (
                            <div key={i} style={{ background: "white", borderRadius: 14, padding: "30px 22px", textAlign: "center", border: "1px solid #e2eeee", boxShadow: "0 4px 18px rgba(0,0,0,0.04)", transition: "transform 0.3s, box-shadow 0.3s" }}>
                                <div style={{ fontSize: 34, marginBottom: 12 }}>{v.icon}</div>
                                <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 19, fontWeight: 700, color: "#062222", marginBottom: 9 }}>{v.title}</h4>
                                <p style={{ fontSize: 13.5, color: "#5a7070", lineHeight: 1.75 }}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Banner */}
            <section style={{ padding: "64px 28px", background: "linear-gradient(135deg,#062222,#0d7377)" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 36, textAlign: "center" }}>
                    {[
                        { n: "25+", l: "Years of Excellence", icon: "🏆" },
                        { n: "5000+", l: "Graduates Placed", icon: "👩‍⚕️" },
                        { n: "50+", l: "Expert Faculty", icon: "📚" },
                        { n: "95%", l: "Placement Rate", icon: "📈" },
                        { n: "4", l: "Nursing Programs", icon: "🎓" },
                        { n: "300+", l: "Bed Teaching Hospital", icon: "🏥" },
                    ].map((s, i) => (
                        <div key={i}>
                            <div style={{ fontSize: 26, marginBottom: 8 }}>{s.icon}</div>
                            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 38, fontWeight: 900, color: "#e8c96a" }}>{s.n}</div>
                            <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.68)", letterSpacing: 1.2, textTransform: "uppercase", marginTop: 4 }}>{s.l}</div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}