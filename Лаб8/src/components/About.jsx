import { useState } from "react";
import aboutPhoto from "../assets/img/about.jpg";
import playIcon from "../assets/img/play.svg";
import VideoModal from "./VideoModal.jsx";
import "./About.css";

const video = {
  id: "0Bmhjf0rKe8",
  title: "Surprised Kitty (Original)",
};

function About() {
  const [videoOpen, setVideoOpen] = useState(false);

  function openVideo(event) {
    event.preventDefault();
    setVideoOpen(true);
  }

  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <a
          className="about-photo"
          href={`https://www.youtube.com/watch?v=${video.id}`}
          onClick={openVideo}
        >
          <img
            className="about-img"
            src={aboutPhoto}
            alt="Хлопець і дівчина обіймають свого пса"
            width="1107"
            height="728"
            loading="lazy"
          />
          <span className="play">
            <img src={playIcon} alt="" width="80" height="80" />
            <span>Подивіться відео</span>
          </span>
        </a>

        <div className="about-text">
          <h2>Тварини давно стали членами родини</h2>
          <p>
            Ми почали з невеликого кабінету на два столи. Тепер у нас шість
            лікарів і власний стаціонар.
          </p>
          <p>
            Кожного пацієнта ведемо від першого огляду: записуємо щеплення,
            вагу й алергії, тож через рік не доведеться пояснювати все
            заново. Якщо щось турбує вночі, можна написати черговому лікарю.
          </p>
          <a className="button" href="booking.html">
            Записатися на огляд
          </a>
        </div>
      </div>

      <VideoModal
        videoId={video.id}
        title={video.title}
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
      />
    </section>
  );
}

export default About;
