import Invitation, { Petals } from "./pages/Invitation";
import CreateInvitation from "./pages/CreateInvitation";
import { Routes, Route, Link } from "react-router-dom";
import Templates from "./pages/Templates";
import { motion } from "framer-motion";
import {
  Heart,
  Menu,
  Sparkles,
  ArrowRight,
  Play,
  Palette,
  Music,
  QrCode,
  Check,
} from "lucide-react";
import "./App.css";
import "./pro.css";
import Effects from "./effects";
import { useState } from "react";

function HomePage() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="website">
      <nav className="navbar">
        <a href="/" className="logo">
          <Heart size={25} />
          <span>Vivah<span className="gold">Verse</span></span>
        </a>

        <div className={menu ? "nav-links open" : "nav-links"} onClick={() => setMenu(false)}>
          <a href="#home">Home</a>
          <Link to="/templates">Templates</Link>
          <a href="#features">Features</a>
        </div>

        <div className="nav-actions">
          <Link to="/templates" className="primary-btn">Create Invitation <ArrowRight size={16} /></Link>
        </div>

        <button className="mobile-menu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Menu /></button>
      </nav>

      <main>
        <section className="hero" id="home">
          <Petals />
          <div className="hero-content">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Sparkles size={15} />
              A NEW WAY TO CELEBRATE FOREVER
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Your love story,
              <br />
              <span>beautifully invited.</span>
            </motion.h1>

            <p className="hero-description">
              Create stunning digital wedding invitations that bring
              your traditions, your story and your special moments to life.
            </p>

            <div className="hero-buttons">
              <Link to="/templates" className="primary-btn large-btn">
                Explore Invitations <ArrowRight size={18} />
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-hearts">
                <Heart />
                <Heart />
                <Heart />
              </div>
              <span>Made for your once-in-a-lifetime moments</span>
            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="invitation-card">
              <div className="card-decoration">✿</div>
              <span className="card-small">TOGETHER WITH THEIR FAMILIES</span>
              <div className="card-divider">❀</div>
              <h2>Wedding<br />Celebration</h2>
              <p className="card-and">Together with love</p>
              <h3>Priya <span>&</span> Aarav</h3>
              <div className="card-divider">❀</div>
              <p className="card-date">20 · FEBRUARY · 2027</p>
              <p className="card-location">JAIPUR, RAJASTHAN</p>
              <div className="card-decoration bottom-decoration">✿</div>
            </div>
            <div className="floating-tag tag-one">♪ Your favourite music</div>
            <div className="floating-tag tag-two">♡ Made with love</div>
          </motion.div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span className="eyebrow">EVERY DETAIL, JUST RIGHT</span>
            <h2>More than just an invitation</h2>
            <p>Everything you need to make your wedding announcement special.</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <Palette />
              <h3>Beautiful Templates</h3>
              <p>Choose from elegant, traditional and modern invitation designs.</p>
            </div>
            <div className="feature-card">
              <Sparkles />
              <h3>Stunning Animations</h3>
              <p>Bring your invitation to life with delightful animations.</p>
            </div>
            <div className="feature-card">
              <Music />
              <h3>Your Favourite Music</h3>
              <p>Add meaningful music to make every invitation memorable.</p>
            </div>
            <div className="feature-card">
              <QrCode />
              <h3>Easy Sharing</h3>
              <p>Share your invitation through a link or a QR code.</p>
            </div>
          </div>
        </section>

        <section className="cta-section" id="templates">
          <span className="eyebrow">YOUR CELEBRATION STARTS HERE</span>
          <h2>Let's make something unforgettable.</h2>
          <p>Your perfect wedding invitation is just a few clicks away.</p>
          <Link to="/templates" className="primary-btn large-btn">
            Create Your Invitation <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer>
        <div className="logo"><Heart size={22} /> Vivah<span className="gold">Verse</span></div>
        <p>Made with love for celebrations that last forever.</p>
        <span>© 2026 VivahVerse. All rights reserved.</span>
      </footer>
    </div>
  );
}

function App() {
  return (
  <>
  <Effects />
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/templates" element={<Templates />} />
    <Route path="/create/:templateId" element={<CreateInvitation />} />
    <Route path="/i/:id" element={<Invitation />} />
    <Route path="*" element={<HomePage />} />
</Routes>
  </>
  );
}

export default App;
