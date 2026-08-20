import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);

  const members = [
    {
      name: "Akshay Bhaktha",
      role: "GENERAL SECRETARY",
      image: "/images/akshay.png",
    },
    {
      name: "Sanskar Bahadkar",
      role: "PRESIDENT",
      image: "/images/sanskar.png",
    },
    {
      name: "Kunal Thore",
      role: "VICE PRESIDENT",
      image: "/images/kunal.png",
    },
    {
      name: "Anans Wadkar",
      role: "TREASURER",
      image: "/images/anans.png",
    },
    {
      name: "Soham Patil",
      role: "MEDIA HEAD",
      image: "/images/soham.png",
    },
    {
      name: "Sahil Padte",
      role: "MEDIA HEAD",
      image: "/images/sahil.png",
    },
    {
      name: "Rushikesh Gurav",
      role: "EVENT HEAD",
      image: "/images/rushikesh.png",
    },
    {
      name: "Ganesh Rane",
      role: "DOCUMENTATION",
      image: "/images/ganesh.png",
    },
    {
      name: "Sharib Khan",
      role: "PLACEMENT",
      image: "/images/sharib.png",
    },
  ];

  const memories = [
    "/images/memory1.jpeg",
    "/images/memory2.jpeg",
    "/images/memory3.jpeg",
    "/images/memory4.jpeg",
    "/images/memory5.jpeg",
    "/images/memory6.jpeg",
    "/images/memory7.jpeg",
    "/images/memory8.jpeg",
    "/images/memory9.jpeg",
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const openMemory = (index) => {
    setSelectedMemory(index);
    document.body.style.overflow = "hidden";
  };

  const closeMemory = () => {
    setSelectedMemory(null);
    document.body.style.overflow = "auto";
  };

  const nextMemory = (event) => {
    event.stopPropagation();

    setSelectedMemory((current) =>
      current === memories.length - 1 ? 0 : current + 1
    );
  };

  const previousMemory = (event) => {
    event.stopPropagation();

    setSelectedMemory((current) =>
      current === 0 ? memories.length - 1 : current - 1
    );
  };

  return (
    <div className="site">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          <span>220</span> BOYZZ
        </div>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>

          <a href="#home" onClick={closeMenu}>
            HOME
          </a>

          <a href="#about" onClick={closeMenu}>
            ABOUT
          </a>

          <a href="#squad" onClick={closeMenu}>
            SQUAD
          </a>

          <a href="#memories" onClick={closeMenu}>
            MEMORIES
          </a>

          <a href="#contact" onClick={closeMenu}>
            CONTACT
          </a>

        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </nav>


      {/* ================= HERO ================= */}

      <section id="home" className="hero">

        <div className="hero-content">

          <p className="small-title">
            WELCOME TO THE FAMILY
          </p>

          <h1>
            THE <span>220</span>
            <br />
            BOYZZ
          </h1>

          <p className="hero-text">
            One squad. One vibe. Endless memories.
          </p>

          <div className="hero-buttons">

            <a
              href="#squad"
              className="primary-btn"
            >
              MEET THE SQUAD
            </a>

            <a
              href="https://www.instagram.com/the_220_boyzz/"
              target="_blank"
              rel="noreferrer"
              className="outline-btn"
            >
              INSTAGRAM ↗
            </a>

          </div>

        </div>

        <div className="scroll">
          SCROLL DOWN
        </div>

        <div className="hero-number">
          220
        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section id="about" className="about section">

        <div className="section-label">
          01 / ABOUT US
        </div>

        <div className="about-grid">

          <div>

            <h2>
              NOT JUST
              <br />
              <span>FRIENDS.</span>
            </h2>

          </div>

          <div className="about-text">

            <p>
              We are more than just a group of friends.
              We are a squad built on crazy rides, late night plans,
              unlimited bakchodi and memories that never get old.
            </p>

            <p>
              Welcome to the world of{" "}
              <strong>THE 220 BOYZZ.</strong>
            </p>

          </div>

        </div>

      </section>


      {/* ================= SQUAD ================= */}

      <section id="squad" className="squad section">

        <div className="section-label">
          02 / THE SQUAD
        </div>

        <div className="section-heading">

          <h2>
            MEET THE <span>BOYZZ</span>
          </h2>

          <p>
            Different personalities. Same madness.
          </p>

        </div>

        <div className="members-grid">

          {members.map((member, index) => (

            <div
              className="member-card"
              key={member.name}
            >

              <div className="member-image">

                <img
                  src={member.image}
                  alt={member.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="image-placeholder">
                  PHOTO
                </div>

                <div className="member-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

              </div>

              <div className="member-info">

                <h3>
                  {member.name}
                </h3>

                <p>
                  {member.role}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= MEMORIES ================= */}

      <section id="memories" className="memories section">

        <div className="section-label">
          03 / MEMORIES
        </div>

        <div className="section-heading">

          <h2>
            OUR <span>MOMENTS</span>
          </h2>

          <p>
            Some moments deserve to stay forever.
          </p>

        </div>

        <div className="gallery">

          {memories.map((image, index) => (

            <div
              className="gallery-item"
              key={image}
              onClick={() => openMemory(index)}
            >

              <img
                src={image}
                alt={`Memory ${index + 1}`}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="gallery-placeholder">
                MEMORY {index + 1}
              </div>

              <div className="gallery-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="gallery-view">
                VIEW
              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="cta">

        <div className="cta-content">

          <p>
            READY TO JOIN THE VIBE?
          </p>

          <h2>
            THIS IS
            <br />
            <span>220 BOYZZ.</span>
          </h2>

          <a
            href="https://www.instagram.com/the_220_boyzz/"
            target="_blank"
            rel="noreferrer"
            className="primary-btn"
          >
            FOLLOW US ON INSTAGRAM ↗
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer id="contact">

        <div className="footer-logo">
          <span>220</span> BOYZZ
        </div>

        <p>
          BUILT WITH FRIENDSHIP • POWERED BY VIBES
        </p>

        <a
          href="https://www.instagram.com/the_220_boyzz/"
          target="_blank"
          rel="noreferrer"
        >
          @the_220_boyzz
        </a>

        <div className="copyright">
          © 2026 THE 220 BOYZZ. ALL RIGHTS RESERVED.
        </div>

      </footer>


      {/* ================= MEMORY LIGHTBOX ================= */}

      {selectedMemory !== null && (

        <div
          className="memory-lightbox"
          onClick={closeMemory}
        >

          <button
            className="lightbox-close"
            onClick={closeMemory}
          >
            ×
          </button>

          <button
            className="lightbox-prev"
            onClick={previousMemory}
          >
            ‹
          </button>

          <div
            className="lightbox-image-container"
            onClick={(event) => event.stopPropagation()}
          >

            <img
              src={memories[selectedMemory]}
              alt={`Memory ${selectedMemory + 1}`}
            />

            <div className="lightbox-counter">
              {String(selectedMemory + 1).padStart(2, "0")}
              {" / "}
              {String(memories.length).padStart(2, "0")}
            </div>

          </div>

          <button
            className="lightbox-next"
            onClick={nextMemory}
          >
            ›
          </button>

        </div>

      )}

    </div>
  );
}

export default App;