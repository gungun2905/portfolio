function Hero() {
  return (
    <div className="hero" style={{ paddingTop: "90px" }}>
      <div className="hero-text">
        <h1>Hi, I'm <span className="neon">Gungun Verma</span></h1>
        <p>Frontend Developer • React • UI/UX • 3D Web</p>

        <button className="cta-btn">View My Work</button>
      </div>

      <div className="cube neon-cube"></div>
    </div>
  );
}

export default Hero;
