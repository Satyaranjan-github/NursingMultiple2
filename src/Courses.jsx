import { useState } from "react";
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

const COURSES = [
    { title: "B.Sc Nursing", duration: "4 Years", seats: 60, eligibility: "10+2 with PCB, Min. 45%", icon: "🎓", img: IMG.c1, desc: "A comprehensive undergraduate program equipping students with in-depth knowledge and practical skills in nursing sciences, patient care, and healthcare management.", subjects: ["Anatomy & Physiology", "Nutrition & Biochemistry", "Nursing Foundations", "Psychology", "Community Health Nursing", "Medical-Surgical Nursing", "Obstetrics & Gynecology", "Pediatric Nursing"], career: ["Staff Nurse", "ICU/CCU Nurse", "Nurse Educator", "Community Health Nurse", "Research Nurse", "OT Nurse"] },
    { title: "GNM Nursing", duration: "3 Years", seats: 40, eligibility: "10+2 with PCB, Min. 40%", icon: "🏥", img: IMG.c2, desc: "General Nursing & Midwifery program providing thorough training in general nursing practices and midwifery under expert faculty supervision.", subjects: ["Anatomy & Physiology", "Fundamentals of Nursing", "Medical-Surgical Nursing", "Mental Health Nursing", "Community Health Nursing", "Midwifery", "Child Health Nursing"], career: ["Staff Nurse", "Home Care Nurse", "School Health Nurse", "Nursing Home Nurse", "Community Worker"] },
    { title: "Post Basic B.Sc", duration: "2 Years", seats: 30, eligibility: "GNM + Registration", icon: "📚", img: IMG.c3, desc: "An advanced qualification for registered nurses seeking to upgrade their credentials to Bachelor's degree level in nursing sciences.", subjects: ["Advanced Nursing Practice", "Nursing Research", "Healthcare Management", "Community Health Nursing", "Advanced Medical-Surgical Nursing", "Mental Health Nursing"], career: ["Senior Staff Nurse", "Nursing Supervisor", "Ward In-Charge", "Nurse Educator", "Healthcare Manager"] },
    { title: "ANM Nursing", duration: "2 Years", seats: 40, eligibility: "10th Pass, Min. 45%", icon: "💉", img: IMG.c4, desc: "Auxiliary Nurse Midwife program designed to train students for primary healthcare delivery at community and rural health centers.", subjects: ["Community Health Nursing", "Health Promotion", "Primary Healthcare", "Maternal & Child Health", "Nutrition & Child Care", "First Aid"], career: ["ANM at PHC/CHC", "Anganwadi Supervisor", "Village Health Nurse", "Maternal Health Worker"] },
];

const FACILITIES = [
    { title: "Modern Hostel", img: IMG.hostel, desc: "Safe, comfortable accommodation with 24/7 security, high-speed Wi-Fi, and all modern amenities for outstation students." },
    { title: "Digital Library", img: IMG.library, desc: "Over 10,000 books, journals, and digital resources to support academic excellence and independent research." },
    { title: "Nursing Labs", img: IMG.lab, desc: "State-of-the-art simulation labs with mannequins and modern equipment for hands-on clinical practice." },
    { title: "Nutritious Cafeteria", img: IMG.food, desc: "Hygienic cafeteria serving balanced, nutritious meals tailored to students' health and energy needs." },
    { title: "Sports & Fitness", img: IMG.sports, desc: "Indoor and outdoor sports facilities promoting physical well-being, recreation, and team spirit." },
    { title: "Clinical Training", img: IMG.clinic, desc: "Attached 300-bed teaching hospital for real-world clinical exposure under senior medical professionals." },
];

// ─── COURSES PAGE ─────────────────────────────────────────────────────────────
export function Courses() {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <>
            {/* Hero */}
            <section style={{ minHeight: "62vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMG.coursesHero})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.38)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(4,18,18,0.72) 0%,rgba(13,115,119,0.42) 100%)" }} />
                <div style={{ position: "relative", zIndex: 1, padding: "140px 28px 80px", maxWidth: 780 }}>
                    <div className="anim-1" style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2.8, color: "#e8c96a", textTransform: "uppercase", marginBottom: 16 }}>Home / Courses</div>
                    <h1 className="anim-2" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(36px,5.5vw,62px)", fontWeight: 900, color: "white", marginBottom: 20, lineHeight: 1.1 }}>Our Nursing Programs</h1>
                    <p className="anim-3" style={{ fontSize: 18, color: "rgba(255,255,255,0.82)", maxWidth: 600, margin: "0 auto", lineHeight: 1.8 }}>INC-approved programs designed to build exceptional nursing professionals ready for the modern healthcare environment.</p>
                </div>
            </section>

            {/* Course Details */}
            <section style={{ padding: "90px 28px", background: "#f5fbfb" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                    <SectionHeader tag="Detailed Information" title="Explore Our Programs" subtitle="Select a program below to view full details, curriculum highlights, and career pathways." />

                    {/* Tab Buttons */}
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 44 }}>
                        {COURSES.map((c, i) => (
                            <button key={i} onClick={() => setActiveTab(i)} style={{
                                padding: "13px 26px", borderRadius: 10, border: "none", fontSize: 14.5,
                                background: activeTab === i ? "linear-gradient(135deg,#0d7377,#062222)" : "white",
                                color: activeTab === i ? "white" : "#062222",
                                fontWeight: activeTab === i ? 600 : 400, boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
                                transition: "all 0.3s",
                            }}>
                                {c.icon} {c.title}
                            </button>
                        ))}
                    </div>

                    {/* Detail Card */}
                    <div key={activeTab} className="fade-in" style={{ background: "white", borderRadius: 22, overflow: "hidden", boxShadow: "0 10px 48px rgba(0,0,0,0.08)" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 0 }} className="two-col">
                            <div style={{ position: "relative", minHeight: 360 }}>
                                <img src={COURSES[activeTab].img} alt={COURSES[activeTab].title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg,rgba(6,34,34,0.72) 0%,transparent 55%)" }} />
                                <div style={{ position: "absolute", bottom: 0, left: 0, padding: 28 }}>
                                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, fontWeight: 700, color: "white" }}>{COURSES[activeTab].title}</div>
                                    <div style={{ fontSize: 14, color: "#e8c96a", marginTop: 4, fontWeight: 500 }}>Duration: {COURSES[activeTab].duration}</div>
                                </div>
                            </div>
                            <div style={{ padding: "36px 36px 28px" }}>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
                                    {[
                                        { l: "Duration", v: COURSES[activeTab].duration },
                                        { l: "Total Seats", v: COURSES[activeTab].seats },
                                        { l: "Eligibility", v: COURSES[activeTab].eligibility },
                                        { l: "Affiliation", v: "OSHU" },
                                    ].map((info, i) => (
                                        <div key={i} style={{ background: "#f5fbfb", borderRadius: 10, padding: "13px 14px" }}>
                                            <div style={{ fontSize: 10.5, color: "#5a7070", letterSpacing: 1.2, textTransform: "uppercase" }}>{info.l}</div>
                                            <div style={{ fontSize: 15, fontWeight: 600, color: "#062222", marginTop: 3 }}>{info.v}</div>
                                        </div>
                                    ))}
                                </div>
                                <p style={{ fontSize: 14.5, color: "#4d6b6b", lineHeight: 1.85, marginBottom: 22 }}>{COURSES[activeTab].desc}</p>
                                <div style={{ marginBottom: 8 }}>
                                    <div style={{ fontSize: 11, fontWeight: 600, color: "#062222", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 11 }}>Career Pathways</div>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                        {COURSES[activeTab].career.map((c, i) => (
                                            <span key={i} style={{ background: "#e0f2f2", color: "#0a5555", padding: "5px 13px", borderRadius: 20, fontSize: 12.5, fontWeight: 500 }}>{c}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={{ padding: "26px 36px 30px", borderTop: "1px solid #edf5f5", background: "#fafefe" }}>
                            <div style={{ fontSize: 11, fontWeight: 600, color: "#062222", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>Key Subjects & Curriculum</div>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 8 }}>
                                {COURSES[activeTab].subjects.map((s, i) => (
                                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#4d6b6b" }}>
                                        <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#0d7377", flexShrink: 0 }} />
                                        {s}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Facilities on Courses Page */}
            <section style={{ padding: "90px 28px", background: "white" }}>
                <div style={{ maxWidth: 1240, margin: "0 auto" }}>
                    <SectionHeader tag="Campus Facilities" title="Facilities We Offer" subtitle="Everything you need to learn, grow, and succeed as a nursing professional at FNNC." />
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 28 }}>
                        {FACILITIES.map((f, i) => (
                            <div key={i} className="fac-card" style={{ borderRadius: 18, overflow: "hidden", background: "white", boxShadow: "0 6px 24px rgba(0,0,0,0.06)", border: "1px solid #e2eeee" }}>
                                <div style={{ height: 210, overflow: "hidden" }}>
                                    <img src={f.img} alt={f.title} className="fac-img" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </div>
                                <div style={{ padding: "22px" }}>
                                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700, color: "#062222", marginBottom: 8 }}>{f.title}</h3>
                                    <p style={{ fontSize: 13.5, color: "#5a7070", lineHeight: 1.75 }}>{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}