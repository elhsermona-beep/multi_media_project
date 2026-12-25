import { Link } from "react-router-dom";

const TEAM = [
  "MONA MOHAMMED",
  "MARIAM MOHAMED",
  "KHADEEJAH MOSALLEM",
];

export default function AboutCredits() {
  return (
    <main className="about-credits-page">
      <Link className="back" to="/" aria-label="Back to Home">
        ←
      </Link>

      <h1>team/credits</h1>

      <section className="team-grid" aria-label="Team members">
        {TEAM.map((member) => (
          <article key={member} className="team-card">
            <div className="avatar-badge" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="#9fb6c8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </div>
            <h2>{member}</h2>
          </article>
        ))}
      </section>

      <section className="makers-intro">
        <h2>About the Makers</h2>
        <p>
          We are a team of three female undergraduate students majoring in Multimedia at the
          Faculty of Computer and Information Sciences (FCIS), Ain Shams University. We designed
          and developed this Virtual Museum of Egypt as our Multimedia course project, bringing
          together UI/UX prototyping in Figma, front-end development in React, and interactive 3D
          models to showcase Egypt&apos;s architectural heritage online.
        </p>
      </section>

      <section className="credits-section">
        <h2>sources :</h2>
        <div className="credit-group">
          <h3>Pyramids of Giza</h3>
          <ul>
            <li>text: Source: Ministry of Tourism and Antiquities — Giza Plateau</li>
            <li>
              URL:{" "}
              <a href="https://egymonuments.gov.eg/en/archaeological-sites/giza-plateau" target="_blank" rel="noreferrer">
                https://egymonuments.gov.eg/en/archaeological-sites/giza-plateau
              </a>
            </li>
          </ul>
        </div>

        <div className="credit-group">
          <h3>Abu Simbel Temple</h3>
          <ul>
            <li>text: Source: Ministry of Tourism and Antiquities — Abu Simbel</li>
            <li>
              URL:{" "}
              <a href="https://egymonuments.gov.eg/archaeological-sites/abu-simbel/" target="_blank" rel="noreferrer">
                https://egymonuments.gov.eg/archaeological-sites/abu-simbel/
              </a>
            </li>
          </ul>
        </div>

        <div className="credit-group">
          <h3>Salah El Din Citadel</h3>
          <ul>
            <li>text: Source: Ministry of Tourism and Antiquities — Cairo Citadel</li>
            <li>
              URL:{" "}
              <a href="https://egymonuments.gov.eg/en/archaeological-sites/cairo-citadel" target="_blank" rel="noreferrer">
                https://egymonuments.gov.eg/en/archaeological-sites/cairo-citadel
              </a>
            </li>
          </ul>
        </div>

        <div className="credit-group">
          <h3>Image &amp; 3D Model Credits :</h3>
          <ul>
            <li>Landmark &amp; background photography: Wikimedia Commons / Public Domain</li>
            <li>Interactive 3D models (.glb): Sketchfab creators (CC BY 4.0)</li>
          </ul>
        </div>
      </section>
    </main>
  );
}