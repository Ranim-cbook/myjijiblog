import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import News from "./pages/News";
import Contact from "./pages/Contact";

export default function App() {
  const [page, setPage] = useState("home");

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app">
      <Navbar current={page} navigate={navigate} />
      {page === "home"    && <Home navigate={navigate} />}
      {page === "news"    && <News />}
      {page === "about"   && <About />}
      {page === "contact" && <Contact />}
      <footer className="footer">
        33221057@students.liu.edu.lb Ranim Alallawi
      </footer>
    </div>
  );
}