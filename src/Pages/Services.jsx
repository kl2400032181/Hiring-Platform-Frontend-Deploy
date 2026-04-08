import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiX } from "react-icons/fi";
import ProfessionalCard from "../Components/ProfessionalCard";
import ServiceCard from "../Components/ServiceCard";
import { categories, professionals, services } from "../data/mockData";

const Services = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "All";

  const [query, setQuery] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingStatus, setBookingStatus] = useState("");
  const [bookingForm, setBookingForm] = useState({ date: "", time: "", notes: "" });

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesText =
        service.name.toLowerCase().includes(query.toLowerCase()) ||
        service.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = categoryFilter === "All" || service.category === categoryFilter;

      return matchesText && matchesCategory;
    });
  }, [query, categoryFilter]);

  const featuredProfessionals = useMemo(
    () => professionals.filter((pro) => pro.rating >= 4.8),
    []
  );

  const openBooking = (service) => {
    setSelectedService(service);
    setBookingStatus("");
  };

  const closeBooking = () => {
    setSelectedService(null);
    setBookingForm({ date: "", time: "", notes: "" });
  };

  const handleBookingSubmit = (event) => {
    event.preventDefault();
    setBookingStatus("Booking confirmed. You will receive updates in your dashboard.");
    setTimeout(() => closeBooking(), 1200);
  };

  const selectedProfessional = selectedService
    ? professionals.find((pro) => pro.id === selectedService.professionalId)
    : null;

  return (
    <main className="container page-section">
      <section className="section-heading">
        <h2>Find the Right Service</h2>
        <p>Search, compare, and book trusted professionals.</p>
      </section>

      <section className="filters-bar">
        <input
          type="text"
          placeholder="Search services or skills"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.name}>{category.name}</option>
          ))}
        </select>
      </section>

      <section className="section">
        <div className="cards-grid">
          {filteredServices.map((service) => {
            const professional = professionals.find((pro) => pro.id === service.professionalId);

            if (!professional) {
              return null;
            }

            return (
              <ServiceCard
                key={service.id}
                service={service}
                professional={professional}
                onBook={openBooking}
              />
            );
          })}
        </div>

        {!filteredServices.length && (
          <p className="empty-state">No services matched your filters. Try another keyword or category.</p>
        )}
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Top Rated Professionals</h2>
          <p>Verified experts with excellent client feedback.</p>
        </div>

        <div className="cards-grid">
          {featuredProfessionals.map((professional) => (
            <ProfessionalCard
              key={professional.id}
              professional={professional}
              onHire={() => {
                const matchedService = services.find((service) => service.professionalId === professional.id);
                if (matchedService) {
                  openBooking(matchedService);
                }
              }}
            />
          ))}
        </div>
      </section>

      {selectedService && selectedProfessional && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Book Service">
          <div className="booking-modal">
            <button className="modal-close" onClick={closeBooking} aria-label="Close booking form">
              <FiX />
            </button>

            <h3>Book Service</h3>

            <form onSubmit={handleBookingSubmit} className="booking-form">
              <label>
                Service
                <input value={selectedService.name} readOnly />
              </label>

              <label>
                Professional
                <input value={selectedProfessional.name} readOnly />
              </label>

              <label>
                Preferred Date
                <input
                  type="date"
                  value={bookingForm.date}
                  onChange={(event) => setBookingForm({ ...bookingForm, date: event.target.value })}
                  required
                />
              </label>

              <label>
                Preferred Time
                <input
                  type="time"
                  value={bookingForm.time}
                  onChange={(event) => setBookingForm({ ...bookingForm, time: event.target.value })}
                  required
                />
              </label>

              <label>
                Additional Notes
                <textarea
                  rows="4"
                  placeholder="Describe your requirements"
                  value={bookingForm.notes}
                  onChange={(event) => setBookingForm({ ...bookingForm, notes: event.target.value })}
                />
              </label>

              <button type="submit">Confirm Booking</button>

              {bookingStatus && <p className="status-success">{bookingStatus}</p>}
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Services;