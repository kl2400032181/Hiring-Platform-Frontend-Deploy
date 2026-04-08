import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

const Hero = ({ categories, metrics, searchQuery, onSearchQueryChange, selectedCategory, onSelectedCategoryChange, onSearch }) => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <h1>Find & Hire the Right Professional</h1>

        <p>
          Connect with verified experts across all industries. Get quality service from
          professionals you can trust.
        </p>

        <form className="hero-search" onSubmit={onSearch}>
          <input
            type="text"
            placeholder="What service do you need?"
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
            aria-label="Search for service"
          />

          <select
            value={selectedCategory}
            onChange={(event) => onSelectedCategoryChange(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {categories.map((item) => (
              <option key={item.id} value={item.name}>{item.name}</option>
            ))}
          </select>

          <button type="submit">
            <FiSearch /> Search
          </button>
        </form>

        <div className="hero-actions">
          <Link to="/auth" className="hero-link-button">
            Login or Create Account
          </Link>
        </div>

        <div className="hero-stats">
          {metrics.map((metric) => (
            <div key={metric.id} className="metric-card">
              <h3>{metric.value}</h3>
              <p>{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;