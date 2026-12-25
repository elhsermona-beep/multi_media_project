import { useState } from "react";
import { Link } from "react-router-dom";
import { places } from "../data.js";
import ItemCard from "../components/ItemCard.jsx";

const CITIES = ["GIZA", "CAIRO", "ASWAN"];

function getCityLabel(place) {
  const raw = `${place.city || ""} ${place.location || ""} ${place.area || ""}`.toUpperCase();
  if (raw.includes("GIZA")) return "GIZA";
  if (raw.includes("ASWAN")) return "ASWAN";
  if (raw.includes("CAIRO")) return "CAIRO";
  return (place.area || place.location || "EGYPT").toUpperCase();
}

export default function Collection() {
  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const filteredPlaces = places.filter((place) => {
    const cityLabel = getCityLabel(place);
    const matchesCity = !selectedCity || cityLabel === selectedCity;
    const q = query.toLowerCase();
    const matchesQuery =
      place.name.toLowerCase().includes(q) ||
      cityLabel.toLowerCase().includes(q) ||
      (place.description || place.text || "").toLowerCase().includes(q);
    return matchesCity && matchesQuery;
  });

  return (
    <main className="collection-page">
      <div className="collection-top">
        <Link className="back" to="/" aria-label="Back to Home">
          ←
        </Link>

        <div className="collection-header-row">
          <h1>explore collection</h1>

          <div className="collection-controls">
            <div className="search-pill">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search landmarks"
                aria-label="Search landmarks"
              />
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
            </div>

            <div className="city-pills" role="group" aria-label="Filter by city">
              {CITIES.map((city) => {
                const active = selectedCity === city;
                return (
                  <button
                    key={city}
                    type="button"
                    className={active ? "city-pill active" : "city-pill"}
                    onClick={() => setSelectedCity(active ? "" : city)}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {filteredPlaces.length === 0 ? (
        <p className="no-results">No landmarks match your search.</p>
      ) : (
        <section className="collection-grid" aria-label="Landmarks">
          {filteredPlaces.map((place) => (
            <ItemCard
              key={place.id}
              variant="collection"
              id={place.id}
              image={place.image}
              title={place.name}
              city={getCityLabel(place)}
              text={place.description || place.text}
            />
          ))}
        </section>
      )}
    </main>
  );
}