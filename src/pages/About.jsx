import profilepic from "../assets/aboutme.jpg";
export default function About() {
  return (
    <main className="page">
      <div className="about-page-layout">
        <div className="about-avatar-wrap">
          <div>
            <img src={profilepic} alt="JiJi"  className="about-avatar"/>
          </div>
        </div>
        <div className="about-body">
          <h2 className="about-name">Hey, I'm JiJi </h2>
          <p>
            Welcome To A Cozy Corner Of The Internet Where All Your Favorite Things Come Together.
            This Blog Is A Mix Of Everything Comforting And Fun—Delicious Food Discoveries, Honest
            Movie Thoughts, Adorable Cat Moments, And Deep Dives Into Great Books.
          </p>
          <p>
            Whether You're Here To Find Your Next Binge-Worthy Game, A Recipe To Try, Or Just To
            Scroll Through Relatable Content, There's Always Something To Enjoy. It's A Space Made
            For Curious Minds And Cozy Vibes, Where Every Post Feels Like A Little Escape.
          </p>
          <div className="skills-section">
            <h3>Topics I write about</h3>
            <div className="skills-grid">
              {["🎬 Movies", "🎮 Games", "📚 Books", "🍜 Food", "🐱 Cats", "✈️ Travel"].map((s) => (
                <span key={s} className="skill-tag">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}