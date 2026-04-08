import { FiCheckCircle, FiMapPin, FiStar } from "react-icons/fi";

const ProfessionalCard = ({ professional, onHire }) => {
  return (
    <article className="professional-card">
      <div className="card-hero">
        {professional.verified && (
          <span className="verified-pill">
            <FiCheckCircle /> Verified
          </span>
        )}

        <img src={professional.avatar} alt={professional.name} />
        <h3>{professional.name}</h3>
        <p>{professional.title}</p>
      </div>

      <div className="card-content">
        <div className="rating-row">
          <span>
            <FiStar /> {professional.rating}
          </span>
          <small>({professional.reviews} reviews)</small>
        </div>

        <span className="chip">{professional.category}</span>
        <p className="card-bio">{professional.bio}</p>

        <div className="card-meta">
          <strong>${professional.price}/hr</strong>
          <span>
            <FiMapPin /> {professional.location}
          </span>
        </div>

        <button onClick={() => onHire(professional)}>Hire Professional</button>
      </div>
    </article>
  );
};

export default ProfessionalCard;