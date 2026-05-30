import { movies } from "../data/movies";

import heroImg from "../assets/fujimont.jpg";
import aboutImg from "../assets/aboutme2.jpg";
import cakeIcon from "../assets/cake.jpg";
import popcornIcon from "../assets/popcorn.jpg";
import dieIcon from "../assets/die.jpg";
import letterIcon from "../assets/letter.jpg";

const iconNav = [
  { label: "About Us",   icon: cakeIcon,    page: "about"   },
  { label: "Movies",     icon: popcornIcon, page: "news"    },
  { label: "Games",      icon: dieIcon,     page: "news"    },
  { label: "Contact Us", icon: letterIcon,  page: "contact" },
];

export default function Home({ navigate }) {
  return (
    <main>
      {/* Hero */}
      <div className="hero">
        <img className="hero-img" src={heroImg} alt="hero" />
        <div className="hero-overlay">
          <h1 className="hero-title">My JiJi</h1>
          <p className="hero-sub">welcome to My JiJi Diary, have a good time</p>
        </div>
      </div>

      {/* Icon navigation row */}
      <div className="icon-nav">
        <div className="icon-nav-inner">
          {iconNav.map((item) => (
            <div key={item.label} className="icon-nav-item" onClick={() => navigate(item.page)}>
              <img src={item.icon} alt={item.label} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="page">
        {/* About the Blog */}
        <div className="about-section">
          <div className="about-text">
            <h2>About The Blog</h2>
            <p>
              Welcome To A Cozy Corner Of The Internet Where All Your Favorite Things Come Together.
              This Blog Is A Mix Of Everything Comforting And Fun—Delicious Food Discoveries, Honest
              Movie Thoughts, Adorable Cat Moments, And Deep Dives Into Great Books. Whether You're
              Here To Find Your Next Binge-Worthy Game, A Recipe To Try, Or Just To Scroll Through
              Relatable Content, There's Always Something To Enjoy. It's A Space Made For Curious
              Minds And Cozy Vibes, Where Every Post Feels Like A Little Escape.
            </p>
            <button className="btn-rose" onClick={() => navigate("about")}>Read more</button>
          </div>
          <img className="about-img" src={aboutImg} alt="about" />
        </div>

        {/* Movies */}
        <h2 className="section-title-big">MOVIES</h2>
        <div className="movies-grid">
          {movies.map((m) => (
            <div key={m.id} className="movie-card">
              <img src={m.poster} alt={m.title} className="movie-poster" />
              <div className="movie-info">
                <div className="movie-title">{m.title}</div>
                <div className="movie-rating">{m.rating}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Us */}
        <ContactSection navigate={navigate} />
      </div>
    </main>
  );
}

function ContactSection({ navigate }) {
  return (
    <div style={{ maxWidth: 520, margin: "0 auto", paddingBottom: 20 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--rose)", textAlign: "center", marginBottom: 28 }}>
        Contact Us
      </h2>
      <div className="form-group">
        <label>Full Name :</label>
        <input className="form-input" placeholder="Full Name" />
      </div>
      <div className="form-group">
        <label>Email :</label>
        <input className="form-input" placeholder="Email" type="email" />
      </div>
      <div className="form-group">
        <label>Message :</label>
        <textarea className="form-input" placeholder="Message..." rows={4} />
      </div>
      <button className="submit-btn" onClick={() => navigate("contact")}>Submit</button>
    </div>
  );
}