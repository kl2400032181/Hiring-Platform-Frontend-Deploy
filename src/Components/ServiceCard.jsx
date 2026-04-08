import { FiClock, FiUser } from "react-icons/fi";

const ServiceCard = ({ service, professional, onBook }) => {
  return (
    <article className="service-card">
      <div className="service-head">
        <h3>{service.name}</h3>
        <span className="chip">{service.category}</span>
      </div>

      <p>{service.description}</p>

      <div className="service-meta">
        <span>
          <FiClock /> {service.duration}
        </span>
        <span>
          <FiUser /> {professional.name}
        </span>
      </div>

      <div className="service-foot">
        <strong>${service.price}</strong>
        <button onClick={() => onBook(service)}>Book Now</button>
      </div>
    </article>
  );
};

export default ServiceCard;