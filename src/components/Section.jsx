const Section = ({ id, title, children, centered }) => {
  return (
    <section id={id} className="team-section py-5">
      <div className="container">
        <h2 className="section-title mb-4">{title}</h2>
        <div className={`row g-4 ${centered ? "justify-content-center" : ""}`}>
          {children}
        </div>
      </div>
    </section>
  );
};

export default Section;
