import { useState } from "react";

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

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
export function Contact() {
    const [form, setForm] = useState({ name: "", email: "", phone: "", program: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required";
        if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email is required";
        if (!form.message.trim()) e.message = "Message is required";
        return e;
    };

    const handleSubmit = () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        setErrors({});
        setSubmitted(true);
        setForm({ name: "", email: "", phone: "", program: "", message: "" });
        setTimeout(() => setSubmitted(false), 6000);
    };

    const inp = (field) => ({
        className: "input-field",
        value: form[field],
        onChange: e => setForm({ ...form, [field]: e.target.value }),
    });

    return (
        <>
            {/* Hero */}
            <section style={{ minHeight: "48vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMG.contactBg})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.38)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(4,18,18,0.75) 0%,rgba(13,115,119,0.45) 100%)" }} />
                <div style={{ position: "relative", zIndex: 1, padding: "140px 28px 70px" }}>
                    <div className="anim-1" style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2.8, color: "#e8c96a", textTransform: "uppercase", marginBottom: 16 }}>Home / Contact</div>
                    <h1 className="anim-2" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(34px,5vw,58px)", fontWeight: 900, color: "white", marginBottom: 16, lineHeight: 1.1 }}>Get In Touch</h1>
                    <p className="anim-3" style={{ fontSize: 17.5, color: "rgba(255,255,255,0.8)", maxWidth: 500, margin: "0 auto" }}>We're here to answer your questions about admissions, programs, and campus life.</p>
                </div>
            </section>

            {/* Main Contact Content */}
            <section style={{ padding: "90px 28px", background: "#f5fbfb" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "start" }} className="contact-grid">

                    {/* Map & Info */}
                    <div>
                        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: "#062222", marginBottom: 8 }}>Find Us Here</h2>
                        <div className="section-divider" style={{ marginBottom: 26 }} />
                        <div style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 10px 36px rgba(0,0,0,0.11)", marginBottom: 28, height: 340 }}>
                            <iframe
                                src="https://www.openstreetmap.org/export/embed.html?bbox=85.72%2C20.20%2C85.92%2C20.38&layer=mapnik&marker=20.2961%2C85.8245"
                                style={{ width: "100%", height: "100%", border: "none" }}
                                title="FNNC Location – Bhubaneswar, Odisha"
                            />
                        </div>
                        <div style={{ background: "white", borderRadius: 16, padding: "26px", boxShadow: "0 6px 24px rgba(0,0,0,0.06)", border: "1px solid #e2eeee" }}>
                            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700, color: "#062222", marginBottom: 18 }}>Contact Information</h3>
                            {[
                                { icon: "📍", t: "Address", v: "NH-16 Bypass, Bhubaneswar, Odisha – 751001, India" },
                                { icon: "📞", t: "Phone", v: "+91 98765 43210 · +91 76543 21098" },
                                { icon: "✉️", t: "Email", v: "info@fnnc.edu.in · admissions@fnnc.edu.in" },
                                { icon: "🕐", t: "Office Hours", v: "Monday – Saturday: 9:00 AM – 5:00 PM" },
                            ].map((item, i) => (
                                <div key={i} style={{ display: "flex", gap: 13, marginBottom: 16, alignItems: "flex-start" }}>
                                    <div style={{ width: 38, height: 38, borderRadius: 10, background: "#e0f2f2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{item.icon}</div>
                                    <div>
                                        <div style={{ fontSize: 10.5, color: "#7a9a9a", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 2 }}>{item.t}</div>
                                        <div style={{ fontSize: 14.5, color: "#062222", fontWeight: 500, lineHeight: 1.55 }}>{item.v}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form */}
                    <div>
                        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: "#062222", marginBottom: 8 }}>Send Us a Message</h2>
                        <div className="section-divider" style={{ marginBottom: 26 }} />
                        <div style={{ background: "white", borderRadius: 20, padding: "38px", boxShadow: "0 10px 40px rgba(0,0,0,0.07)", border: "1px solid #e2eeee" }}>
                            {submitted ? (
                                <div style={{ textAlign: "center", padding: "44px 20px" }}>
                                    <div style={{ fontSize: 52, marginBottom: 18 }}>✅</div>
                                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: "#062222", marginBottom: 10 }}>Message Sent Successfully!</h3>
                                    <p style={{ fontSize: 15.5, color: "#5a7070", lineHeight: 1.8 }}>Thank you for reaching out! Our admissions team will get back to you within 24 hours.</p>
                                </div>
                            ) : (
                                <div>
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                                        <div>
                                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#062222", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 7 }}>Full Name *</label>
                                            <input {...inp("name")} type="text" placeholder="Your full name" />
                                            {errors.name && <div style={{ fontSize: 12, color: "#d44", marginTop: 4 }}>{errors.name}</div>}
                                        </div>
                                        <div>
                                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#062222", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 7 }}>Email Address *</label>
                                            <input {...inp("email")} type="email" placeholder="your@email.com" />
                                            {errors.email && <div style={{ fontSize: 12, color: "#d44", marginTop: 4 }}>{errors.email}</div>}
                                        </div>
                                    </div>

                                    <div style={{ marginBottom: 18 }}>
                                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#062222", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 7 }}>Phone Number</label>
                                        <input {...inp("phone")} type="tel" placeholder="+91 XXXXX XXXXX" />
                                    </div>

                                    <div style={{ marginBottom: 18 }}>
                                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#062222", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 7 }}>Program of Interest</label>
                                        <select {...inp("program")} className="input-field">
                                            <option value="">Select a program...</option>
                                            {COURSES.map(c => <option key={c.title} value={c.title}>{c.title} ({c.duration})</option>)}
                                            <option value="General">General Inquiry</option>
                                        </select>
                                    </div>

                                    <div style={{ marginBottom: 28 }}>
                                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#062222", letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 7 }}>Your Message *</label>
                                        <textarea {...inp("message")} placeholder="Tell us how we can help you..." rows={5} className="input-field" style={{ resize: "vertical" }} />
                                        {errors.message && <div style={{ fontSize: 12, color: "#d44", marginTop: 4 }}>{errors.message}</div>}
                                    </div>

                                    <button onClick={handleSubmit} className="btn-primary" style={{ width: "100%", padding: "17px", fontSize: 16 }}>
                                        Send Message →
                                    </button>
                                    <p style={{ fontSize: 12.5, color: "#7a9a9a", textAlign: "center", marginTop: 14, lineHeight: 1.6 }}>We respect your privacy. Your information will never be shared with third parties.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Contact Strip */}
            <section style={{ padding: "52px 28px", background: "linear-gradient(135deg,#062222,#0d7377)" }}>
                <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 32, textAlign: "center" }}>
                    {[
                        { icon: "📞", title: "Call Us", sub: "+91 98765 43210", action: "Call Now" },
                        { icon: "✉️", title: "Email Us", sub: "info@fnnc.edu.in", action: "Send Email" },
                        { icon: "📍", title: "Visit Us", sub: "NH-16, Bhubaneswar, Odisha", action: "Get Directions" },
                        { icon: "🕐", title: "Office Hours", sub: "Mon – Sat: 9AM – 5PM", action: "Plan a Visit" },
                    ].map((item, i) => (
                        <div key={i}>
                            <div style={{ fontSize: 30, marginBottom: 12 }}>{item.icon}</div>
                            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 600, color: "white", marginBottom: 6 }}>{item.title}</div>
                            <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.68)", marginBottom: 14 }}>{item.sub}</div>
                            <div style={{ fontSize: 13, color: "#e8c96a", fontWeight: 600, letterSpacing: 0.5, cursor: "pointer" }}>{item.action} →</div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}