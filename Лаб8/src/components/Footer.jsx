import logo from "../assets/img/logo.svg";
import { address, emergencyPhone, phone, schedule, socials } from "../data/contacts.js";
import { homeLink } from "../utils/links.js";
import "./Footer.css";

function Footer({ page }) {
  return (
    <footer className="site-footer" id="contacts">
      <div className="container footer-grid">
        <div className="footer-about">
          <a className="logo" href={homeLink(page)}>
            <img src={logo} alt="" width="40" height="40" />
            <span>Лапка</span>
          </a>
          <p>
            Ветклініка, грумінг і перетримка на Зеленій. Лікуємо собак і котів,
            а при клініці працює притулок.
          </p>
          <ul className="socials">
            {socials.map((item) => (
              <li key={item.name}>
                <a href={item.href}>
                  <img src={item.icon} alt={item.name} width="16" height="16" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer-column" aria-label="Розділи сайту">
          <h2 className="footer-title">Сайт</h2>
          <ul className="footer-list">
            <li>
              <a href={homeLink(page, "#services")}>Послуги</a>
            </li>
            <li>
              <a href={homeLink(page, "#about")}>Про нас</a>
            </li>
            <li>
              <a href={homeLink(page, "#reviews")}>Відгуки</a>
            </li>
            <li>
              <a href="booking.html">Запис на прийом</a>
            </li>
          </ul>
        </nav>

        <div className="footer-column">
          <h2 className="footer-title">Контакти</h2>
          <ul className="footer-list">
            <li>{address}</li>
            <li>
              <a href={phone.href}>{phone.label}</a>
            </li>
            <li>
              Екстрена лінія: <a href={emergencyPhone.href}>{emergencyPhone.label}</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h2 className="footer-title">Графік</h2>
          <ul className="footer-list">
            {schedule.map((item) => (
              <li key={item.days}>
                {item.days}: {item.hours}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Ветклініка «Лапка»</p>
        <p>Лабораторна робота №8, Пустоляков Д.Є., ІК-41</p>
      </div>
    </footer>
  );
}

export default Footer;
