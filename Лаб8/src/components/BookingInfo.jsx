import { address, emergencyPhone, schedule } from "../data/contacts.js";
import "./BookingInfo.css";

const steps = [
  "Ви залишаєте заявку на сайті.",
  "Адміністратор дзвонить і підтверджує час.",
  "Ви приходите з паспортом тварини, якщо він є.",
];

function BookingInfo() {
  return (
    <aside className="booking-info-column">
      <div className="info-card">
        <h2 className="info-title">Як проходить запис</h2>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step}>
              <span className="step-number">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="info-card">
        <h2 className="info-title">Де ми</h2>
        <p>{address}</p>
        <ul className="info-hours">
          {schedule.map((item) => (
            <li key={item.days}>
              <span>{item.days}</span>
              <span>{item.hours}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="info-card info-card-blue">
        <h2 className="info-title">Терміново?</h2>
        <p>Якщо тварині погано просто зараз, не чекайте дзвінка, а телефонуйте черговому лікарю.</p>
        <a className="button" href={emergencyPhone.href}>
          {emergencyPhone.label}
        </a>
      </div>
    </aside>
  );
}

export default BookingInfo;
