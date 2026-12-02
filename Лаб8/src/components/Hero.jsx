import bone from "../assets/img/bone.svg";
import heroDog from "../assets/img/hero-dog.webp";
import arrowIcon from "../assets/img/icon-arrow.svg";
import puppies from "../assets/img/puppies.jpg";
import wave from "../assets/img/wave.svg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1>Рятуємо тварин, змінюємо життя</h1>
          <p>
            Ветклініка, грумінг і перетримка в одному місці. Працюємо із
            собаками й котами з 2015 року.
          </p>
          <a className="button" href="#services">
            Наші послуги
          </a>

          <a className="hero-card" href="#about">
            <img
              className="hero-card-photo"
              src={puppies}
              alt="Цуценята австралійської вівчарки"
              width="420"
              height="280"
            />
            <span className="hero-card-title">Турбота, на яку заслуговує ваш улюбленець</span>
            <span className="hero-card-arrow">
              <img src={arrowIcon} alt="" width="16" height="16" />
            </span>
          </a>
        </div>

        <div className="hero-image">
          <span className="hero-circle"></span>
          <img className="bone bone-top" src={bone} alt="" width="44" height="20" />
          <img className="bone bone-bottom" src={bone} alt="" width="44" height="20" />
          <img
            className="hero-dog"
            src={heroDog}
            alt="Цвергшнауцер у круглих окулярах"
            width="760"
            height="821"
            fetchPriority="high"
          />
        </div>
      </div>

      <img className="wave" src={wave} alt="" width="1440" height="140" />
    </section>
  );
}

export default Hero;
