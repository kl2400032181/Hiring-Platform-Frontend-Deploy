import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Hero from "../Components/Hero";
import ProfessionalCard from "../Components/ProfessionalCard";
import ServiceCard from "../Components/ServiceCard";
import { categories, platformMetrics, professionals, services } from "../data/mockData";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const featuredProfessionals = useMemo(
    () => professionals.slice(0, 3),
    []
  );

  const popularServices = useMemo(
    () => services.slice(0, 3),
    []
  );

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();

    if (searchQuery.trim()) {
      params.set("q", searchQuery.trim());
    }

    if (selectedCategory !== "All") {
      params.set("category", selectedCategory);
    }

    navigate(`/services?${params.toString()}`);
  };

  const handleGoToServices = () => {
    navigate("/services");
  };

  return (
    <main>
      <Hero
        categories={categories}
        metrics={platformMetrics}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectedCategoryChange={setSelectedCategory}
        onSearch={handleSearch}
      />

      <section id="categories" className="section container">
        <div className="section-heading">
          <h2>Browse by Category</h2>
          <p>Find professionals in your area of need.</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <article key={category.id} className="category-card">
              <h3>{category.icon} {category.name}</h3>
              <p>{category.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="professionals" className="section container">
        <div className="section-heading">
          <h2>Top Rated Professionals</h2>
          <p>Discover highly-rated experts ready to help.</p>
        </div>

        <div className="cards-grid">
          {featuredProfessionals.map((professional) => (
            <ProfessionalCard
              key={professional.id}
              professional={professional}
              onHire={handleGoToServices}
            />
          ))}
        </div>
      </section>

      <section id="services" className="section container">
        <div className="section-heading">
          <h2>Popular Services</h2>
          <p>Book the most requested services in seconds.</p>
        </div>

        <div className="cards-grid">
          {popularServices.map((service) => {
            const professional = professionals.find((pro) => pro.id === service.professionalId);

            if (!professional) {
              return null;
            }

            return (
              <ServiceCard
                key={service.id}
                service={service}
                professional={professional}
                onBook={handleGoToServices}
              />
            );
          })}
        </div>
      </section>

      <section className="section container process-wrap">
        <div className="section-heading">
          <h2>How It Works</h2>
          <p>Get the help you need in 4 simple steps.</p>
        </div>

        <div className="steps-grid">
          <article><span>1</span><h3>Search</h3><p>Browse professionals by category or service.</p></article>
          <article><span>2</span><h3>Compare</h3><p>Review profiles, ratings, and pricing.</p></article>
          <article><span>3</span><h3>Hire</h3><p>Book the best fit and schedule quickly.</p></article>
          <article><span>4</span><h3>Review</h3><p>Share feedback to build trust in the platform.</p></article>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of satisfied users and professionals on ProConnect.</p>
          <div className="cta-actions">
            <Link to="/services" className="btn-solid">Book a Service</Link>
            <Link to="/dashboard" className="btn-outline">Open Dashboard</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;