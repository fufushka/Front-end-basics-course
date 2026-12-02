import "./Help.css";

function Help() {
  return (
    <section className="help" id="help">
      <div className="container">
        <h2>Шукаємо небайдужих</h2>
        <p>
          Притулок при клініці щомісяця приймає 10–15 тварин. Допомогти можна
          грошима, кормом або часом: щосуботи волонтери гуляють із собаками.
        </p>
        <div className="help-buttons">
          <a className="button button-outline" href="#about">
            Детальніше
          </a>
          <a className="button" href="#contacts">
            Підтримати
          </a>
        </div>
      </div>
    </section>
  );
}

export default Help;
