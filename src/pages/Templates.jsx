
import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Crown, ArrowRight } from "lucide-react";
import templates from "../data/templates";
import "./Templates.css";

function Templates() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Traditional",
    "Elegant",
    "Floral",
    "Luxury",
    "Modern",
    "Nature",
  ];

  const filteredTemplates =
    activeCategory === "All"
      ? templates
      : templates.filter(
          (template) => template.category === activeCategory
        );

  return (
    <div className="templates-page">
      <header className="templates-header">
        <Link to="/" className="templates-logo">
          <Heart size={24} />
          Vivah<span>Verse</span>
        </Link>

        <Link to="/" className="back-home">
          Back to Home
        </Link>
      </header>

      <section className="templates-intro">
        <span className="template-eyebrow">
          FIND YOUR PERFECT DESIGN
        </span>

        <h1>Wedding Invitation Templates</h1>

        <p>
          Beautifully designed invitations for every tradition,
          celebration and love story.
        </p>
      </section>

      <section className="gallery-section">
        <div className="gallery-top">
          <h2>Explore Designs</h2>
          <span>{filteredTemplates.length} Templates</span>
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="template-grid">
          {filteredTemplates.map((template) => (
            <div className="template-card" key={template.id}>
              <div
                className={`template-art ${template.style}`}
                style={{
                  background: template.color,
                  color: template.accent,
                }}
              >
                <div className="template-border">
                  <span className="art-decoration">✿</span>

                  <small>TOGETHER WITH THEIR FAMILIES</small>

                  <div className="art-divider">❀</div>

                  <h3>Wedding<br />Celebration</h3>

                  <p>With love and blessings</p>

                  <h2>Priya <span>&</span> Aarav</h2>

                  <div className="art-divider">❀</div>

                  <small>20 · FEBRUARY · 2027</small>

                  <div className="art-decoration bottom">✿</div>
                </div>

                {template.isPremium && (
                  <div className="premium-tag">
                    <Crown size={13} />
                    PREMIUM
                  </div>
                )}

                <div className="template-overlay">
                  <Link to={`/create/${template.id}`}>
                    Use This Template <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="template-info">
                <div>
                  <h3>{template.name}</h3>
                  <p>{template.category}</p>
                </div>

                <span className="template-price">
                  {template.isPremium
                    ? `₹${template.price}`
                    : "FREE"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Templates;
