import { useEffect, useState } from "react";
import phoneIcon from "../assets/img/icon-phone.svg";
import pinIcon from "../assets/img/icon-pin.svg";
import logo from "../assets/img/logo.svg";
import { address, phone, socials } from "../data/contacts.js";
import useScrollSpy from "../hooks/useScrollSpy.js";
import { homeLink } from "../utils/links.js";
import "./Header.css";

const menu = [
  { id: "home", hash: "#top", label: "Головна" },
  { id: "services", hash: "#services", label: "Послуги" },
  { id: "about", hash: "#about", label: "Про нас" },
  { id: "reviews", hash: "#reviews", label: "Відгуки" },
  { id: "contacts", hash: "#contacts", label: "Контакти" },
];

const homeSections = menu.map((item) => item.id);
const noSections = [];

function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, active } = useScrollSpy(page === "home" ? homeSections : noSections);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const desktop = window.matchMedia("(min-width: 901px)");
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const onWidthChange = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onWidthChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onWidthChange);
    };
  }, [menuOpen]);

  function handleMenuClick(event) {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  }

  return (
    <>
      <div className="topbar" id="top">
        <div className="container topbar-inner">
          <ul className="socials">
            {socials.map((item) => (
              <li key={item.name}>
                <a href={item.href}>
                  <img src={item.icon} alt={item.name} width="16" height="16" />
                </a>
              </li>
            ))}
          </ul>

          <ul className="contacts">
            <li>
              <img src={pinIcon} alt="" width="16" height="16" />
              {address}
            </li>
            <li>
              <img src={phoneIcon} alt="" width="16" height="16" />
              <a href={phone.href}>{phone.label}</a>
            </li>
          </ul>
        </div>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container navbar">
          <a className="logo" href={homeLink(page)}>
            <img src={logo} alt="" width="40" height="40" />
            <span>Лапка</span>
          </a>

          <nav
            className={`menu${menuOpen ? " is-open" : ""}`}
            id="main-menu"
            aria-label="Головне меню"
            onClick={handleMenuClick}
          >
            <ul>
              {menu.map((item) => (
                <li key={item.id}>
                  <a
                    className={active === item.id ? "is-active" : undefined}
                    href={homeLink(page, item.hash)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            className="button button-small"
            href="booking.html"
            aria-current={page === "booking" ? "page" : undefined}
          >
            Записатися
          </a>

          <button
            className={`burger${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-controls="main-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="burger-line burger-line-top"></span>
            <span className="burger-line burger-line-middle"></span>
            <span className="burger-line burger-line-bottom"></span>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
