import { useState } from "react";
import { Link } from "react-router-dom";
import { places } from "../data.js";

export default function MapPage() {
  const [search, setSearch] = useState("");
  const found = places.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="map-page">
      <div>
        <Link className="back" aria-label="Back" to="/">←</Link>
        <h1>Egypt<br />Map</h1>
        <p className="intro">
          From the pyramids outside Cairo to an island temple near Aswan,
          follow the Nile through three landmarks.
        </p>
        <div className="panel">
          <h2>Choose the landmark of your choice</h2>
          {found.map((p) => (
            <div className="place" key={p.id}>
              <span className="number">0{p.id}</span>
              <h3><Link to={"/item/" + p.id}>{p.name}</Link></h3>
              <strong>{p.area}</strong>
              <p>{p.text}</p>
            </div>
          ))}
          {found.length === 0 && <p>No landmark matches that name.</p>}
          <div className="place">
            <span className="number">04</span>
            <h3>Search for a place?</h3>
            <strong>Egypt</strong>
            <input type="search" aria-label="Search landmarks" placeholder="Search landmarks"
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
      </div>
      <figure>
        <div className="map">
          <img src="/map.jpg" alt="Map of Egypt and the Nile" />
          {places.map((p) => (
            <Link className="number pin" key={p.id} to={"/item/" + p.id} title={p.name}
              style={{ left: p.x + "%", top: p.y + "%" }}>
              0{p.id}
            </Link>
          ))}
        </div>
        <figcaption>
          <span>FIG. 01 / EGYPT &amp; THE NILE</span>
          <span>Numbered markers match the landmark list.</span>
        </figcaption>
      </figure>
    </main>
  );
}
