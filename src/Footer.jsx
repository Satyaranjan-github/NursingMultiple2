// ─── FOOTER ─────────────────────────────────────────────────────────────────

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

const COURSES = [
    { title: "B.Sc Nursing", duration: "4 Years", seats: 60, eligibility: "10+2 with PCB, Min. 45%", icon: "🎓", img: IMG.c1, desc: "A comprehensive undergraduate program equipping students with in-depth knowledge and practical skills in nursing sciences, patient care, and healthcare management.", subjects: ["Anatomy & Physiology", "Nutrition & Biochemistry", "Nursing Foundations", "Psychology", "Community Health Nursing", "Medical-Surgical Nursing", "Obstetrics & Gynecology", "Pediatric Nursing"], career: ["Staff Nurse", "ICU/CCU Nurse", "Nurse Educator", "Community Health Nurse", "Research Nurse", "OT Nurse"] },
    { title: "GNM Nursing", duration: "3 Years", seats: 40, eligibility: "10+2 with PCB, Min. 40%", icon: "🏥", img: IMG.c2, desc: "General Nursing & Midwifery program providing thorough training in general nursing practices and midwifery under expert faculty supervision.", subjects: ["Anatomy & Physiology", "Fundamentals of Nursing", "Medical-Surgical Nursing", "Mental Health Nursing", "Community Health Nursing", "Midwifery", "Child Health Nursing"], career: ["Staff Nurse", "Home Care Nurse", "School Health Nurse", "Nursing Home Nurse", "Community Worker"] },
    { title: "Post Basic B.Sc", duration: "2 Years", seats: 30, eligibility: "GNM + Registration", icon: "📚", img: IMG.c3, desc: "An advanced qualification for registered nurses seeking to upgrade their credentials to Bachelor's degree level in nursing sciences.", subjects: ["Advanced Nursing Practice", "Nursing Research", "Healthcare Management", "Community Health Nursing", "Advanced Medical-Surgical Nursing", "Mental Health Nursing"], career: ["Senior Staff Nurse", "Nursing Supervisor", "Ward In-Charge", "Nurse Educator", "Healthcare Manager"] },
    { title: "ANM Nursing", duration: "2 Years", seats: 40, eligibility: "10th Pass, Min. 45%", icon: "💉", img: IMG.c4, desc: "Auxiliary Nurse Midwife program designed to train students for primary healthcare delivery at community and rural health centers.", subjects: ["Community Health Nursing", "Health Promotion", "Primary Healthcare", "Maternal & Child Health", "Nutrition & Child Care", "First Aid"], career: ["ANM at PHC/CHC", "Anganwadi Supervisor", "Village Health Nurse", "Maternal Health Worker"] },
];


export function Footer({ setPage }) {
    return (
        <footer style={{ background: "#030f0f", color: "rgba(255,255,255,0.75)" }}>
            <div style={{ maxWidth: 1240, margin: "0 auto", padding: "72px 28px 0" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr", gap: 44 }} className="two-col">
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 18 }}>
                            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg,#c9a84c,#e8c96a)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>✚</div>
                            <div>
                                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, fontWeight: 700, color: "white" }}>Florence Nightingale</div>
                                <div style={{ fontSize: 10, color: "#c9a84c", letterSpacing: 2.5, textTransform: "uppercase" }}>Nursing College</div>
                            </div>
                        </div>
                        <p style={{ fontSize: 13.5, lineHeight: 1.9, color: "rgba(255,255,255,0.55)", marginBottom: 22 }}>
                            Nurturing compassionate healthcare professionals since 1998. Approved by INC & ONC, affiliated to Odisha State Health University.
                        </p>
                        <div style={{ display: "flex", gap: 10 }}>
                            {[{ l: "f", t: "Facebook" }, { l: "in", t: "Instagram" }, { l: "tw", t: "Twitter" }, { l: "yt", t: "YouTube" }].map(s => (
                                <div key={s.l} title={s.t} style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#c9a84c", cursor: "pointer", transition: "background 0.2s" }}>
                                    {s.l}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 19, fontWeight: 600, color: "white", marginBottom: 20 }}>Quick Links</h4>
                        {[{ label: "Home", p: "home" }, { label: "About Us", p: "about" }, { label: "Our Courses", p: "courses" }, { label: "Admissions", p: "contact" }, { label: "Contact", p: "contact" }].map(l => (
                            <div key={l.p + l.label} onClick={() => setPage(l.p)} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 11, cursor: "pointer", fontSize: 14, color: "rgba(255,255,255,0.58)", transition: "color 0.2s" }}>
                                <span style={{ color: "#c9a84c", fontSize: 9 }}>▶</span>{l.label}
                            </div>
                        ))}
                    </div>

                    <div>
                        <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 19, fontWeight: 600, color: "white", marginBottom: 20 }}>Programs</h4>
                        {COURSES.map(c => (
                            <div key={c.title} onClick={() => setPage("courses")} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 11, cursor: "pointer", fontSize: 14, color: "rgba(255,255,255,0.58)" }}>
                                <span style={{ color: "#c9a84c", fontSize: 9 }}>▶</span>{c.title} ({c.duration})
                            </div>
                        ))}
                    </div>

                    <div>
                        <h4 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 19, fontWeight: 600, color: "white", marginBottom: 20 }}>Contact Info</h4>
                        {[
                            { icon: "📍", text: "NH-16 Bypass, Cuttack, Odisha – 751001" },
                            { icon: "📞", text: "+91 98765 43210 / +91 9876543210" },
                            { icon: "✉️", text: "info@fnnc.edu.in" },
                            { icon: "🕐", text: "Mon – Sat: 9:00 AM – 5:00 PM" },
                        ].map((item, i) => (
                            <div key={i} style={{ display: "flex", gap: 11, marginBottom: 14, alignItems: "flex-start" }}>
                                <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>{item.icon}</span>
                                <span style={{ fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.65 }}>{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: 1240, margin: "44px auto 0", padding: "20px 28px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>© 2024 Florence Nightingale Nursing College. All Rights Reserved.</span>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>INC Approved · ONC Recognized · Govt. of Odisha</span>
            </div>
            <div style={{ height: 24 }} />
        </footer>
    );
}