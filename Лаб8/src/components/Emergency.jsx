import callIcon from "../assets/img/icon-call.svg";
import { emergencyPhone, schedule } from "../data/contacts.js";
import "./Emergency.css";

function Emergency() {
  return (
    <section className="emergency" id="emergency">
      <div className="container">
        <div className="emergency-card">
          <span className="emergency-icon">
            <img src={callIcon} alt="" width="28" height="28" />
          </span>
          <h2>Екстрена допомога? Дзвоніть нам</h2>
          <ul className="emergency-hours">
            {schedule.map((item) => (
              <li key={item.days}>
                {item.days}: {item.hours}
              </li>
            ))}
          </ul>
          <a className="button" href={emergencyPhone.href}>
            {emergencyPhone.label}
          </a>
        </div>
      </div>
    </section>
  );
}

export default Emergency;
