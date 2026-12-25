import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ title }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <Link className="brand" to="/" onClick={close}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path d="M12 3L2 20h20L12 3zm0 4.2L18.4 18H5.6L12 7.2z" />
        </svg>
        {title}
      </Link>
      <nav className={open ? "links open" : "links"}>
        <Link to="/" onClick={close}>Home</Link>
        <Link to="/collection" onClick={close}>Collection</Link>
        <Link to="/map" onClick={close}>Map</Link>
        <Link to="/about" onClick={close}>About &amp; Credits</Link>
      </nav>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
    </header>
  );
}