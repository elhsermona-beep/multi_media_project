import { Link, useParams } from "react-router-dom";
import { places } from "../data.js";
import ModelViewer from "../components/ModelViewer.jsx";

const LANDMARK_DETAILS = {
  pyramids: {
    eraLocation: "Old Kingdom • Giza, Egypt",
    date: "Old Kingdom (4th Dynasty, c. 2613–2494 BCE)",
    location: "Giza Plateau, Giza, Egypt",
    material: "Limestone, granite, and mortar",
    description:
      "Built as monumental royal tombs for Fourth Dynasty pharaohs Khufu, Khafre, and Menkaure, the Pyramids of Giza stand as enduring masterpieces of ancient Egyptian engineering and precision stone masonry.",
    sourceName: "Ministry of Tourism and Antiquities — Giza Plateau",
    sourceUrl: "https://egymonuments.gov.eg/en/archaeological-sites/giza-plateau",
    image: "/pyramids.webp",
    model: "/models/pyramids.glb",
  },
  abusimbel: {
    eraLocation: "New Kingdom • Aswan, Egypt",
    date: "New Kingdom (19th Dynasty, c. 1264–1244 BCE)",
    location: "Abu Simbel, Aswan, Upper Egypt",
    material: "Carved sandstone cliff (living rock)",
    description:
      "Carved directly into a sandstone cliff during the reign of Ramesses II in the 13th century BCE, the Great Temple of Abu Simbel is famous for its four colossal seated statues of the pharaoh guarding the entrance. In the 1960s, the entire monument was cut into blocks and relocated to higher ground to save it from the rising waters of Lake Nasser.",
    sourceName: "Ministry of Tourism and Antiquities — Abu Simbel",
    sourceUrl: "https://egymonuments.gov.eg/archaeological-sites/abu-simbel/",
    image: "/abu-simbel.webp",
    model: "/models/abu-simbel.glb",
  },
  citadel: {
    eraLocation: "Ayyubid Era • Cairo, Egypt",
    date: "Ayyubid Dynasty (1176–1193 CE)",
    location: "Muqattam Hills, Cairo, Egypt",
    material: "Limestone blocks",
    description:
      "Founded in 1176 CE by Sultan Salah al-Din al-Ayyubi to fortify Cairo against Crusader attacks, this hilltop fortress complex served as Egypt's seat of government and royal residence for nearly seven centuries.",
    sourceName: "Ministry of Tourism and Antiquities — Cairo Citadel",
    sourceUrl: "https://egymonuments.gov.eg/en/archaeological-sites/cairo-citadel",
    image: "/citadel.webp",
    model: "/models/citadel.glb",
  },
};

function getExtras(item) {
  const key = `${item.id} ${item.name}`.toLowerCase();
  if (key.includes("pyramid")) return LANDMARK_DETAILS.pyramids;
  if (key.includes("simbel")) return LANDMARK_DETAILS.abusimbel;
  return LANDMARK_DETAILS.citadel;
}

export default function ItemPage() {
  const { id } = useParams();
  const item = places.find((p) => p.id === id);

  if (!item) {
    return (
      <main className="item-page">
        <h1>Item not found</h1>
        <p>We could not find that landmark in our collection.</p>
        <Link to="/map">Back to the map</Link>
      </main>
    );
  }

  const extra = getExtras(item);
  const eraLocation = item.eraLocation || extra.eraLocation;
  const date = item.date || extra.date;
  const location = item.location || extra.location || item.area;
  const material = item.material || extra.material;
  const description = item.description || extra.description || item.text;
  const sourceName = item.sourceName || extra.sourceName;
  const sourceUrl = item.sourceUrl || extra.sourceUrl;
  const image = item.image || extra.image;
  const model = item.model || extra.model;

  return (
    <main className="item-page">
      <Link className="back" to="/map" aria-label="Back to Map">
        ←
      </Link>

      <div className="item-layout">
        <section className="item-left">
          <h1>{item.name} 3D</h1>
          <ModelViewer modelPath={model} fallbackImage={image} title={item.name} />
        </section>

        <section className="item-right">
          <h2>{eraLocation}</h2>
          <p className="item-desc">{description}</p>

          <div className="key-facts-box">
            <h3>Key Facts Box</h3>
            <ul>
              <li><strong>Era / Date:</strong> {date}</li>
              <li><strong>Location:</strong> {location}</li>
              <li><strong>Primary Material:</strong> {material}</li>
              <li><strong>3D Format:</strong> .glb interactive preview</li>
              <li>
                <strong>Source:</strong>{" "}
                <a href={sourceUrl} target="_blank" rel="noreferrer">
                  {sourceName}
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}