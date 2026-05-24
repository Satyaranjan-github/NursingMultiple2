import { useEffect, useState } from "react";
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

const TESTIMONIALS = [
    { name: "Priya Sharma", role: "B.Sc Nursing Graduate, 2023", img: IMG.p1, text: "Florence Nightingale College of Nursing gave me the foundation I needed to excel in my career. The faculty's dedication and the state-of-the-art facilities made my learning journey truly exceptional. I now work at AIIMS Bhubaneswar and couldn't be prouder of where I started." },
    { name: "Rahul Kumar", role: "GNM Student, Final Year", img: IMG.p2, text: "The clinical training opportunities here are unmatched. Being attached to a real hospital from day one gave me confidence and competence that my peers from other colleges simply don't have. The faculty mentorship is what truly sets this college apart." },
    { name: "Anita Patel", role: "ANM Graduate, Now Staff Nurse", img: IMG.p3, text: "I was the first in my family to pursue nursing. The college's scholarship program and supportive environment made it possible. Today I serve my community as a staff nurse at the District Hospital, and I owe it all to this wonderful institution." },
];

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
export function HomePage({ setPage }) {
    const [tIdx, setTIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setTIdx(p => (p + 1) % TESTIMONIALS.length), 5000);
        return () => clearInterval(t);
    }, []);

    return (
        <>
            {/* ── HERO ── */}
            <section style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMG.heroBg})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.45)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg,rgba(4,20,20,0.6) 0%,rgba(13,115,119,0.35) 100%)" }} />

                {/* Decorative rings */}
                {[200, 340, 480].map((r, i) => (
                    <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: r, height: r, border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", transform: "translate(-50%,-50%)", animation: `spin ${20 + i * 8}s linear infinite` }} />
                ))}

                <div style={{ position: "relative", zIndex: 2, maxWidth: 860, padding: "140px 28px 90px" }}>
                    <div className="anim-1">
                        <span style={{ display: "inline-block", background: "rgba(201,168,76,0.18)", border: "1px solid rgba(201,168,76,0.4)", color: "#e8c96a", padding: "6px 20px", borderRadius: 30, fontSize: 12, fontWeight: 600, letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 22 }}>
                            Welcome to Excellence in Nursing Education
                        </span>
                    </div>
                    <h1 className="anim-2 hero-title" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(42px,7vw,80px)", fontWeight: 900, color: "white", lineHeight: 1.07, marginBottom: 6 }}>Florence Nightingale</h1>
                    <h1 className="anim-3 hero-title" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(42px,7vw,80px)", fontWeight: 900, color: "#e8c96a", lineHeight: 1.07, marginBottom: 26 }}>Nursing College</h1>
                    <p className="anim-4" style={{ fontSize: "clamp(15px,2.2vw,19px)", color: "rgba(255,255,255,0.82)", lineHeight: 1.85, marginBottom: 42 }}>
                        Shaping compassionate nurses and healthcare leaders since 1998.<br />Your journey to a meaningful career in nursing starts here.
                    </p>
                    <div className="anim-5" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                        <button onClick={() => setPage("courses")} className="btn-gold" style={{ padding: "17px 40px", fontSize: 16 }}>Explore Courses</button>
                        <button onClick={() => setPage("contact")} className="btn-outline" style={{ padding: "17px 40px", fontSize: 16 }}>Apply Now →</button>
                    </div>

                    {/* Stats */}
                    <div className="anim-6 stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28, marginTop: 64, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                        {[{ n: "25+", l: "Years of Excellence" }, { n: "5000+", l: "Alumni Worldwide" }, { n: "95%", l: "Placement Rate" }, { n: "4", l: "Programs Offered" }].map((s, i) => (
                            <div key={i} style={{ textAlign: "center" }}>
                                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 38, fontWeight: 900, color: "#e8c96a", lineHeight: 1 }}>{s.n}</div>
                                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.6)", letterSpacing: 1.2, textTransform: "uppercase", marginTop: 5 }}>{s.l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── ABOUT SNIPPET ── */}
            <section style={{ padding: "90px 28px", background: "#f5fbfb" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="two-col">
                    <div>
                        <div className="tag-badge" style={{ marginBottom: 14 }}>Who We Are</div>
                        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(28px,3.5vw,42px)", fontWeight: 700, color: "#062222", marginBottom: 16, lineHeight: 1.2 }}>Building Tomorrow's Healthcare Heroes</h2>
                        <div className="section-divider" style={{ marginBottom: 22 }} />
                        <p style={{ fontSize: 15.5, color: "#4d6b6b", lineHeight: 1.9, marginBottom: 16 }}>Florence Nightingale Nursing College (FNNC) is a premier institution dedicated to excellence in nursing education. Established in 1998, we have been at the forefront of producing skilled, compassionate, and ethical nursing professionals.</p>
                        <p style={{ fontSize: 15.5, color: "#4d6b6b", lineHeight: 1.9, marginBottom: 30 }}>With state-of-the-art infrastructure, expert faculty, and an attached 300-bed teaching hospital, we provide the best possible academic and clinical training environment in Odisha.</p>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 34 }}>
                            {["INC Approved", "ONC Recognized", "NAAC Accredited", "Hospital Attached"].map(item => (
                                <div key={item} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 14.5, color: "#062222", fontWeight: 500 }}>
                                    <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#e0f2f2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#0d7377", flexShrink: 0 }}>✓</span>
                                    {item}
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setPage("about")} className="btn-primary" style={{ padding: "15px 34px", fontSize: 15 }}>Learn More About Us</button>
                    </div>
                    <div style={{ position: "relative" }}>
                        <img src={IMG.aboutSnip} alt="About FNNC" style={{ width: "100%", height: 480, objectFit: "cover", borderRadius: 18, boxShadow: "0 24px 64px rgba(13,115,119,0.18)" }} />
                        <div style={{ position: "absolute", bottom: -22, left: -22, background: "linear-gradient(135deg,#062222,#0d7377)", borderRadius: 14, padding: "18px 24px", boxShadow: "0 12px 32px rgba(0,0,0,0.22)" }}>
                            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, fontWeight: 900, color: "#e8c96a" }}>Est. 1998</div>
                            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: 2, marginTop: 2 }}>LEGACY OF EXCELLENCE</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── COURSES ── */}
            <section style={{ padding: "90px 28px", background: "white" }}>
                <div style={{ maxWidth: 1240, margin: "0 auto" }}>
                    <SectionHeader tag="Our Programs" title="Courses We Offer" subtitle="Choose from our INC-approved nursing programs designed to give you the best start in your healthcare career." />
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(264px,1fr))", gap: 28 }}>
                        {COURSES.map((course, i) => (
                            <div key={i} className="course-card" style={{ borderRadius: 18, overflow: "hidden", background: "white", border: "1px solid #e2eeee", boxShadow: "0 6px 24px rgba(0,0,0,0.06)" }}>
                                <div style={{ height: 168, overflow: "hidden", position: "relative" }}>
                                    <img src={course.img} alt={course.title} className="card-img" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(6,34,34,0.55) 0%,transparent 60%)" }} />
                                    <div style={{ position: "absolute", top: 14, left: 14, fontSize: 26 }}>{course.icon}</div>
                                    <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.92)", borderRadius: 20, padding: "3px 13px", fontSize: 12, fontWeight: 700, color: "#062222" }}>{course.duration}</div>
                                </div>
                                <div style={{ padding: "24px 24px 22px" }}>
                                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, color: "#062222", marginBottom: 10 }}>{course.title}</h3>
                                    <p style={{ fontSize: 13.5, color: "#5a7070", lineHeight: 1.75, marginBottom: 18 }}>{course.desc}</p>
                                    <div style={{ padding: "14px 0", borderTop: "1px solid #edf4f4", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div>
                                            <div style={{ fontSize: 10.5, color: "#7a9a9a", letterSpacing: 1.2, textTransform: "uppercase" }}>Seats Available</div>
                                            <div style={{ fontSize: 18, fontWeight: 700, color: "#0d7377", marginTop: 1 }}>{course.seats}</div>
                                        </div>
                                        <button onClick={() => setPage("courses")} className="btn-primary" style={{ padding: "9px 20px", fontSize: 13 }}>Learn More</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FACILITIES ── */}
            <section style={{ padding: "90px 28px", background: "#f5fbfb" }}>
                <div style={{ maxWidth: 1240, margin: "0 auto" }}>
                    <SectionHeader tag="Campus Life" title="World-Class Facilities" subtitle="We provide everything our students need to thrive academically, professionally, and personally on campus." />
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

            {/* ── TESTIMONIALS ── */}
            <section style={{ padding: "90px 28px", background: "linear-gradient(150deg,#062222 0%,#0d7377 100%)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -120, right: -120, width: 450, height: 450, border: "1px solid rgba(255,255,255,0.05)", borderRadius: "50%" }} />
                <div style={{ position: "absolute", bottom: -80, left: -80, width: 300, height: 300, border: "1px solid rgba(255,255,255,0.05)", borderRadius: "50%" }} />
                <div style={{ maxWidth: 860, margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <SectionHeader tag="Student Stories" title="What Our Students Say" subtitle="Hear from the nurses who started their remarkable journey with us." light />

                    <div key={tIdx} className="fade-in" style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 22, padding: "52px 52px 44px", textAlign: "center" }}>
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 64, color: "#c9a84c", lineHeight: 0.8, marginBottom: 24 }}>"</div>
                        <p style={{ fontSize: 17.5, color: "rgba(255,255,255,0.92)", lineHeight: 1.95, marginBottom: 38, fontStyle: "italic" }}>
                            {TESTIMONIALS[tIdx].text}
                        </p>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
                            <img src={TESTIMONIALS[tIdx].img} alt={TESTIMONIALS[tIdx].name} style={{ width: 66, height: 66, borderRadius: "50%", objectFit: "cover", border: "3px solid #c9a84c" }} />
                            <div style={{ textAlign: "left" }}>
                                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700, color: "white" }}>{TESTIMONIALS[tIdx].name}</div>
                                <div style={{ fontSize: 13.5, color: "#e8c96a", marginTop: 2 }}>{TESTIMONIALS[tIdx].role}</div>
                            </div>
                        </div>
                    </div>

                    {/* Carousel Controls */}
                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14, marginTop: 32 }}>
                        <button onClick={() => setTIdx(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                            style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.28)", color: "white", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
                        {TESTIMONIALS.map((_, i) => (
                            <button key={i} onClick={() => setTIdx(i)} style={{ height: 10, width: i === tIdx ? 32 : 10, borderRadius: 5, background: i === tIdx ? "#c9a84c" : "rgba(255,255,255,0.3)", border: "none", transition: "all 0.35s ease" }} />
                        ))}
                        <button onClick={() => setTIdx(p => (p + 1) % TESTIMONIALS.length)}
                            style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.28)", color: "white", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
                    </div>
                </div>
            </section>

            {/* ── CONTACT CTA ── */}
            <section style={{ position: "relative", padding: "110px 28px", textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMG.contactBg})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.38)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(4,18,18,0.75) 0%,rgba(13,115,119,0.55) 100%)" }} />
                <div style={{ position: "relative", zIndex: 1, maxWidth: 680, margin: "0 auto" }}>
                    <div className="tag-badge" style={{ background: "rgba(255,255,255,0.12)", color: "#e8c96a", border: "1px solid rgba(255,255,255,0.22)", marginBottom: 20 }}>Start Your Journey</div>
                    <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(30px,4.5vw,52px)", fontWeight: 700, color: "white", marginBottom: 18, lineHeight: 1.2 }}>Ready to Begin Your Nursing Career?</h2>
                    <p style={{ fontSize: 16.5, color: "rgba(255,255,255,0.78)", marginBottom: 44, lineHeight: 1.85 }}>Applications for the 2024–25 academic year are now open. Limited seats available. Take the first step toward a fulfilling career in healthcare today.</p>
                    <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
                        <button onClick={() => setPage("contact")} className="btn-gold" style={{ padding: "18px 46px", fontSize: 16 }}>Contact Us Today</button>
                        <button onClick={() => setPage("courses")} className="btn-outline" style={{ padding: "18px 46px", fontSize: 16 }}>View All Courses</button>
                    </div>
                </div>
            </section>
        </>
    );
}