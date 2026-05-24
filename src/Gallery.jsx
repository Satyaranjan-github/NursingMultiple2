import { useEffect, useState } from "react";

const IMG = {
    g1: "https://images.unsplash.com/photo-1580281657702-257584239a55?w=900&q=80",
    g2: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&q=80",
    g3: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=900&q=80",
    g4: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&q=80",
    g5: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=900&q=80",
    g6: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=900&q=80",
    g7: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
    g8: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=900&q=80",
    g9: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=900&q=80",
    g10: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=900&q=80",
    g11: "https://images.unsplash.com/photo-1588776814546-1ffbb503cde6?w=900&q=80",
    g12: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=900&q=80",
};

const GALLERY = [
    { img: IMG.g1, cat: "Clinical Training", label: "Students in Simulation Lab" },
    { img: IMG.g2, cat: "Clinical Training", label: "Hospital Ward Practice" },
    { img: IMG.g3, cat: "Campus Life", label: "Campus Study Sessions" },
    { img: IMG.g4, cat: "Clinical Training", label: "Anatomy Lab Session" },
    { img: IMG.g5, cat: "Academic", label: "Classroom Lecture" },
    { img: IMG.g6, cat: "Events", label: "Annual Cultural Fest" },
    { img: IMG.g7, cat: "Campus Life", label: "Library & Research" },
    { img: IMG.g8, cat: "Clinical Training", label: "Patient Care Practice" },
    { img: IMG.g9, cat: "Events", label: "Graduation Ceremony" },
    { img: IMG.g10, cat: "Clinical Training", label: "ICU Training Module" },
    { img: IMG.g11, cat: "Academic", label: "Faculty Workshop" },
    { img: IMG.g12, cat: "Events", label: "Health Awareness Camp" },
];

const GALLERY_CATS = ["All", "Clinical Training", "Campus Life", "Academic", "Events"];

export function Gallery() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [lightbox, setLightbox] = useState(null);
    const [visible, setVisible] = useState(12);

    const filtered = activeFilter === "All"
        ? GALLERY
        : GALLERY.filter(g => g.cat === activeFilter);

    const open = (idx) => setLightbox({ idx, filtered });
    const close = () => setLightbox(null);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => { setVisible(12); }, [activeFilter]);

    useEffect(() => {
        const onKey = (e) => {
            if (!lightbox) return;
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") setLightbox(lb => ({ ...lb, idx: (lb.idx - 1 + lb.filtered.length) % lb.filtered.length }));
            if (e.key === "ArrowRight") setLightbox(lb => ({ ...lb, idx: (lb.idx + 1) % lb.filtered.length }));
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightbox]);

    const toShow = filtered.slice(0, visible);

    const catCounts = GALLERY_CATS.reduce((acc, cat) => {
        acc[cat] = cat === "All" ? GALLERY.length : GALLERY.filter(g => g.cat === cat).length;
        return acc;
    }, {});

    return (
        <>

            <section style={{ minHeight: "62vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMG.aboutHero})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.4)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(4,18,18,0.7) 0%,rgba(13,115,119,0.45) 100%)" }} />
                <div style={{ position: "relative", zIndex: 1, padding: "140px 28px 80px", maxWidth: 780 }}>
                    <div className="anim-1" style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2.8, color: "#e8c96a", textTransform: "uppercase", marginBottom: 16 }}>Home / Gallery</div>
                    <h1 className="anim-2" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(38px,6vw,64px)", fontWeight: 900, color: "white", marginBottom: 20, lineHeight: 1.1 }}>Explore Our Gallery</h1>
                    <p className="anim-3" style={{ fontSize: 18, color: "rgba(255,255,255,0.82)", lineHeight: 1.8, maxWidth: 600, margin: "0 auto" }}> Discover clinical excellence, vibrant campus life, academic learning,
                        and unforgettable student moments at Florence Nightingale Nursing
                        College.</p>
                </div>
            </section>

            {/* ───────────── REDESIGNED RESPONSIVE GALLERY SECTION ───────────── */}
            {/* ── SMALL CARD RESPONSIVE GALLERY ── */}
            <section
                style={{
                    padding: "50px 20px",
                    background: "#f7fcfc",
                }}
            >
                <div
                    style={{
                        maxWidth: 1350,
                        margin: "0 auto",
                    }}
                >
                    {/* FILTERS */}
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            gap: 12,
                            marginBottom: 40,
                        }}
                    >
                        {GALLERY_CATS.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                style={{
                                    border:
                                        activeFilter === cat
                                            ? "1px solid #0d7377"
                                            : "1px solid rgba(13,115,119,0.15)",
                                    background:
                                        activeFilter === cat
                                            ? "linear-gradient(135deg,#0d7377,#0a5c5f)"
                                            : "#fff",
                                    color: activeFilter === cat ? "#fff" : "#0d7377",
                                    padding: "10px 18px",
                                    borderRadius: 50,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    fontSize: 13,
                                    fontWeight: 600,
                                    transition: "0.3s ease",
                                    boxShadow:
                                        activeFilter === cat
                                            ? "0 8px 18px rgba(13,115,119,0.18)"
                                            : "0 2px 8px rgba(0,0,0,0.04)",
                                }}
                            >
                                {cat}

                                <span
                                    style={{
                                        width: 20,
                                        height: 20,
                                        borderRadius: "50%",
                                        background:
                                            activeFilter === cat
                                                ? "rgba(255,255,255,0.2)"
                                                : "#e6f5f5",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 10,
                                        fontWeight: 700,
                                    }}
                                >
                                    {catCounts[cat]}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* RESPONSIVE SMALL CARD GRID */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                window.innerWidth < 576
                                    ? "repeat(1,1fr)"
                                    : window.innerWidth < 900
                                        ? "repeat(2,1fr)"
                                        : window.innerWidth < 1200
                                            ? "repeat(3,1fr)"
                                            : "repeat(4,1fr)",
                            gap: 20,
                        }}
                    >
                        {toShow.map((item, i) => (
                            <div
                                key={i}
                                onClick={() => open(i)}
                                className="gallery-small-card"
                                style={{
                                    position: "relative",
                                    borderRadius: 20,
                                    overflow: "hidden",
                                    background: "#fff",
                                    cursor: "pointer",
                                    transition: "0.4s ease",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
                                }}
                            >
                                {/* IMAGE */}
                                <div
                                    style={{
                                        height: window.innerWidth < 576 ? 240 : 220,
                                        overflow: "hidden",
                                    }}
                                >
                                    <img
                                        src={item.img}
                                        alt={item.label}
                                        loading="lazy"
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            transition: "transform 0.6s ease",
                                        }}
                                    />
                                </div>

                                {/* CONTENT */}
                                <div
                                    style={{
                                        padding: "18px 18px 20px",
                                    }}
                                >
                                    {/* CATEGORY */}
                                    <div
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            padding: "6px 12px",
                                            borderRadius: 30,
                                            background: "#eef8f8",
                                            color: "#0d7377",
                                            fontSize: 10,
                                            fontWeight: 700,
                                            letterSpacing: 1.3,
                                            textTransform: "uppercase",
                                            marginBottom: 14,
                                        }}
                                    >
                                        {item.cat}
                                    </div>

                                    {/* TITLE */}
                                    <h3
                                        style={{
                                            fontFamily: "'Cormorant Garamond', serif",
                                            fontSize: 24,
                                            color: "#062222",
                                            lineHeight: 1.2,
                                            marginBottom: 12,
                                            fontWeight: 700,
                                        }}
                                    >
                                        {item.label}
                                    </h3>

                                    {/* ACTION */}
                                    {/* ── VIEW PHOTO BUTTON ── */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();

                                                setLightbox({
                                                    idx: i,
                                                    filtered: toShow,
                                                });
                                            }}
                                            style={{
                                                border: "none",
                                                background: "transparent",
                                                color: "#0d7377",
                                                fontSize: 13,
                                                fontWeight: 700,
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 8,
                                                padding: 0,
                                            }}
                                        >
                                            View Photo

                                            <div
                                                style={{
                                                    width: 34,
                                                    height: 34,
                                                    borderRadius: "50%",
                                                    background: "#0d7377",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    color: "#fff",
                                                    fontSize: 15,
                                                }}
                                            >
                                                ↗
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* LOAD MORE */}
                    <div
                        style={{
                            textAlign: "center",
                            marginTop: 55,
                        }}
                    >
                        {visible < filtered.length ? (
                            <button
                                onClick={() => setVisible((v) => v + 6)}
                                style={{
                                    border: "none",
                                    background: "linear-gradient(135deg,#0d7377,#0a5c5f)",
                                    color: "#fff",
                                    padding: "16px 34px",
                                    borderRadius: 60,
                                    fontSize: 14,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                    boxShadow: "0 10px 25px rgba(13,115,119,0.2)",
                                }}
                            >
                                Load More Photos
                            </button>
                        ) : (
                            <p
                                style={{
                                    color: "#6b8585",
                                    fontSize: 14,
                                }}
                            >
                                You've viewed all photos.
                            </p>
                        )}
                    </div>
                </div>
            </section>
            {/* ── MODAL / LIGHTBOX ── */}
            {lightbox && (
                <div
                    onClick={() => setLightbox(null)}
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0,0,0,0.82)",
                        backdropFilter: "blur(8px)",
                        zIndex: 9999,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "20px",
                        animation: "fadeIn 0.3s ease",
                    }}
                >
                    {/* CLOSE BUTTON */}
                    <button
                        onClick={() => setLightbox(null)}
                        style={{
                            position: "absolute",
                            top: 24,
                            right: 24,
                            width: 46,
                            height: 46,
                            borderRadius: "50%",
                            border: "none",
                            background: "rgba(255,255,255,0.12)",
                            color: "#fff",
                            fontSize: 22,
                            cursor: "pointer",
                            backdropFilter: "blur(10px)",
                        }}
                    >
                        ✕
                    </button>

                    {/* MODAL CONTENT */}
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            width: "100%",
                            maxWidth: 1000,
                            borderRadius: 24,
                            overflow: "hidden",
                            background: "#fff",
                            position: "relative",
                            animation: "scaleIn 0.35s ease",
                        }}
                    >
                        {/* IMAGE */}
                        <div
                            style={{
                                width: "100%",
                                maxHeight: "75vh",
                                overflow: "hidden",
                                background: "#000",
                            }}
                        >
                            <img
                                src={lightbox.filtered[lightbox.idx].img}
                                alt={lightbox.filtered[lightbox.idx].label}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                        </div>

                        {/* CONTENT */}
                        <div
                            style={{
                                padding: "24px",
                            }}
                        >
                            <div
                                style={{
                                    display: "inline-flex",
                                    padding: "6px 14px",
                                    borderRadius: 40,
                                    background: "#eef8f8",
                                    color: "#0d7377",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    letterSpacing: 1.2,
                                    textTransform: "uppercase",
                                    marginBottom: 14,
                                }}
                            >
                                {lightbox.filtered[lightbox.idx].cat}
                            </div>

                            <h2
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontSize: "clamp(28px,4vw,42px)",
                                    color: "#062222",
                                    lineHeight: 1.1,
                                    marginBottom: 12,
                                }}
                            >
                                {lightbox.filtered[lightbox.idx].label}
                            </h2>

                            <p
                                style={{
                                    color: "#6b8585",
                                    fontSize: 15,
                                    lineHeight: 1.7,
                                }}
                            >
                                Florence Nightingale Nursing College gallery showcase.
                            </p>
                        </div>

                        {/* PREV BUTTON */}
                        <button
                            onClick={() =>
                                setLightbox((prev) => ({
                                    ...prev,
                                    idx:
                                        prev.idx === 0
                                            ? prev.filtered.length - 1
                                            : prev.idx - 1,
                                }))
                            }
                            style={{
                                position: "absolute",
                                left: 18,
                                top: "50%",
                                transform: "translateY(-50%)",
                                width: 50,
                                height: 50,
                                borderRadius: "50%",
                                border: "none",
                                background: "rgba(255,255,255,0.15)",
                                color: "#fff",
                                fontSize: 28,
                                cursor: "pointer",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            ‹
                        </button>

                        {/* NEXT BUTTON */}
                        <button
                            onClick={() =>
                                setLightbox((prev) => ({
                                    ...prev,
                                    idx:
                                        prev.idx === prev.filtered.length - 1
                                            ? 0
                                            : prev.idx + 1,
                                }))
                            }
                            style={{
                                position: "absolute",
                                right: 18,
                                top: "50%",
                                transform: "translateY(-50%)",
                                width: 50,
                                height: 50,
                                borderRadius: "50%",
                                border: "none",
                                background: "rgba(255,255,255,0.15)",
                                color: "#fff",
                                fontSize: 28,
                                cursor: "pointer",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            ›
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}