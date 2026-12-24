const Hero = ({ title, subtitle }) => {
  return (
    <header className="hero-section py-5 text-center">
      <div className="container">
        <h1 className="hero-title mb-2">{title}</h1>
        <p className="hero-subtitle mb-0">{subtitle}</p>
      </div>
    </header>
  );
};

export default Hero;
