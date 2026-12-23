import { Link } from "react-router-dom";
import ItemCard from "../components/ItemCard.jsx";
import { cards } from "../data.js";
import aboutUsImg from "../assets/aboutus.jpg";

export default function Home() {
  return (
    <main>
      <div className="hero">
        <h1 className="sr-only">Virtual Museum of Egypt</h1>
        <Link className="welcome" to="/map">Welcome</Link>
        <section className="about" id="about">
          <div>
            <h2>About Us:</h2>
            <p>
              The Virtual Museum of Egypt is a student-built online exhibition
              exploring historic Egyptian landmarks, pharaonic monuments &amp;
              Islamic sites. Rather than just reading static captions, visitors
              can browse curated items, explore locations on an interactive map
              tour, and inspect 3D models directly in the browser.
            </p>
          </div>
          <img className="about-thumb" src={aboutUsImg} alt="The Great Sphinx with a pyramid behind it" />
        </section>
      </div>
      <section className="cards" id="collection">
        <h2 className="sr-only">Features</h2>
        {cards.map((card) => (
          <ItemCard key={card.title} {...card} />
        ))}
      </section>
    </main>
  );
}
