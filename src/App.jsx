import { useState } from "react";
import { About } from "./About";
import { Contact } from "./Contact";
import { Courses } from "./Courses";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { GlobalStyles } from "./GlobalStyles";
import { HomePage } from "./Home";
import { Navbar } from "./Navbar";

export default function App() {
  const [page, setPage] = useState("home");

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'DM Sans',sans-serif" }}>
      <GlobalStyles />
      <Navbar page={page} setPage={navigate} />
      <main>
        {page === "home" && <HomePage setPage={navigate} />}
        {page === "about" && <About />}
        {page === "courses" && <Courses />}
        {page === "gallery" && <Gallery />}
        {page === "contact" && <Contact />}
      </main>
      <Footer setPage={navigate} />
    </div>
  );
}