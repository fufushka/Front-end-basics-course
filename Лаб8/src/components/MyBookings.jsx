import { findService } from "../data/services.js";
import { parseDate } from "../utils/booking.js";
import "./MyBookings.css";

function MyBookings({ bookings, onCancel }) {
  return (
    <section className="my-bookings" aria-labelledby="my-bookings-title">
      <div className="container">
        <h2 id="my-bookings-title">Ваші записи</h2>
        <p className="my-bookings-note">Записи зберігаються в цьому браузері, тож бачите їх лише ви.</p>

        <ul className="booking-list">
          {bookings.map((booking) => {
            const date = parseDate(booking.date);
            return (
              <li className="booking-item" key={booking.id}>
                <span className="booking-date">
                  <span className="booking-day">{date.getDate()}</span>
                  <span className="booking-month">
                    {date.toLocaleDateString("uk-UA", { month: "short" })}
                  </span>
                </span>
                <span className="booking-info">
                  <span className="booking-service">{findService(booking.service)?.title}</span>
                  <span>
                    {date.toLocaleDateString("uk-UA", { weekday: "long" })}, {booking.time} ·{" "}
                    {booking.petName}
                  </span>
                </span>
                <button
                  className="button button-light button-small"
                  type="button"
                  onClick={() => onCancel(booking.id)}
                >
                  Скасувати
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default MyBookings;
