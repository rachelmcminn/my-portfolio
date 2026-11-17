import { Link } from "react-router-dom";
import Icon from "../Icon";

const NAV_ITEMS = [
  { label: "About", to: "/#about", type: "section" },
  { label: "Projects", to: "/#projects", type: "section" },
  { label: "Experiments", to: "/#experiments", type: "section" },
  { label: "Photography", to: "/photography", type: "page" },
  {
    label: "Past Portfolio",
    to: "https://racminn.wixsite.com/home",
    type: "external",
  },
];

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const close = () => setMenuOpen(false);

  const renderLink = (item) =>
    item.type === "external" ? (
      <a
        key={item.label}
        href={item.to}
        className="nav-link"
        target="_blank"
        rel="noopener noreferrer"
        onClick={close}
      >
        {item.label}
      </a>
    ) : (
      <Link key={item.label} to={item.to} className="nav-link" onClick={close}>
        {item.label}
      </Link>
    );

  return (
    <nav>
      {menuOpen && <div className="nav-overlay" onClick={close} />}
      <div className="nav-bar">
        <Link
          to="/"
          id="nav-link-main"
          className="nav-link"
          tabIndex="0"
          onClick={close}
        >
          Rachel McMinn
        </Link>

        <button
          className="mobile-menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon
            icon={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}
            style={{ fontSize: "28px" }}
          />
        </button>

        <div id="nav-menu" className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <div id="primary-nav" className="nav-links">
            {NAV_ITEMS.map(renderLink)}
          </div>
          <div className="social-links">
            <a
              href="https://github.com/rachelmcminn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon icon="fa-brands fa-github" style={{ fontSize: "28px" }} />
            </a>
            <a
              href="https://www.linkedin.com/in/rachelmcminn/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon icon="fa-brands fa-linkedin" style={{ fontSize: "28px" }} />
            </a>
            <a href="mailto:racminn@gmail.com">
              <Icon icon="fa-solid fa-envelope" style={{ fontSize: "28px" }} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
