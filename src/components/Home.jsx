import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>Organize Your Life ✨</h1>
          <p>Simple. Powerful. Beautiful Todo Management.</p>
          <button 
          onClick={() => navigate("/todos")}
          className="cta-btn">Get Started</button>
        </div>
      </section>

      <section className="parallax"></section>

      <section className="features">
        <h2>Why Choose Our Todo App?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>⚡ Fast</h3>
            <p>Blazing fast performance & real-time updates.</p>
          </div>

          <div className="feature-card">
            <h3>🔐 Secure</h3>
            <p>Encrypted authentication & safe data storage.</p>
          </div>

          <div className="feature-card">
            <h3>📱 Responsive</h3>
            <p>Works perfectly on desktop, tablet & mobile.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <h2>Start Managing Tasks Like a Pro 🚀</h2>
        <button
         className="cta-btn"
         onClick={() => navigate("/auth")}
         >Create Account</button>
      </section>

    </div>
  );
}

export default Home;