import { useState } from "react";
import bone from "../assets/img/bone.svg";
import wave from "../assets/img/wave.svg";
import BookingForm from "../components/BookingForm.jsx";
import BookingInfo from "../components/BookingInfo.jsx";
import BookingSuccess from "../components/BookingSuccess.jsx";
import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import MyBookings from "../components/MyBookings.jsx";
import { loadBookings, saveBookings, sortBookings } from "../utils/booking.js";
import "./BookingPage.css";

function BookingPage() {
  const [bookings, setBookings] = useState(() => sortBookings(loadBookings(new Date())));
  const [lastBooking, setLastBooking] = useState(null);

  function updateBookings(list) {
    const sorted = sortBookings(list);
    setBookings(sorted);
    saveBookings(sorted);
  }

  function handleBook(booking) {
    updateBookings([...bookings, booking]);
    setLastBooking(booking);
  }

  function handleCancel(id) {
    updateBookings(bookings.filter((booking) => booking.id !== id));
    if (lastBooking?.id === id) {
      setLastBooking(null);
    }
  }

  return (
    <>
      <Header page="booking" />

      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Запис на прийом</h1>
            <p>
              Залиште заявку, і ми передзвонимо, щоб підтвердити час. Платити
              наперед не треба.
            </p>
          </div>
          <img className="bone page-bone-top" src={bone} alt="" width="44" height="20" />
          <img className="bone page-bone-bottom" src={bone} alt="" width="44" height="20" />
          <img className="wave" src={wave} alt="" width="1440" height="140" />
        </section>

        <div className="booking">
          <div className="container booking-grid">
            {lastBooking ? (
              <BookingSuccess booking={lastBooking} onReset={() => setLastBooking(null)} />
            ) : (
              <BookingForm onBook={handleBook} />
            )}
            <BookingInfo />
          </div>
        </div>

        {bookings.length > 0 && <MyBookings bookings={bookings} onCancel={handleCancel} />}
      </main>

      <Footer page="booking" />
    </>
  );
}

export default BookingPage;
