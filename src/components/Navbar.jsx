import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ title }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <Link className="brand" to="/" onClick={close}>
        <span className="logo" aria-hidden="true" />
        {title}
      </Link>
      <nav className={open ? "links open" : "links"}>
        <Link to="/" onClick={close}>Home</Link>
        <Link to="/#collection" onClick={close}>Collection</Link>
        <Link to="/#about" onClick={close}>About</Link>
      </nav>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
    </header>
  );
}
