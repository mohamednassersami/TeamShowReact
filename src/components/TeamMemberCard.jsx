const TeamMemberCard = ({ name, role, image, bio, social }) => {
  return (
    <div className="col-12 col-md-6 col-lg-3">
      <article className="card team-card h-100">
        <img src={image} className="card-img-top team-avatar" alt={name} />
        <div className="card-body d-flex flex-column">
          <h4 className="card-title team-name">{name}</h4>
          <p className="team-role mb-2">{role}</p>
          <p className="card-text team-bio flex-grow-1">{bio}</p>
          {social && (
            <a href={social} target="_blank" className="btn team-link mt-3">
              LinkedIn
            </a>
          )}
        </div>
      </article>
    </div>
  );
};

export default TeamMemberCard;
