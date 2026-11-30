import { Component } from "react";

const BLUE = { backgroundColor: "#1f3fbf", color: "#ffffff" };
const GREEN = { backgroundColor: "#3ddc5a", color: "#0b2a10" };

function pickColors(clicks, first, second) {
  if (clicks === 0) {
    return undefined;
  }
  return clicks % 2 === 1 ? first : second;
}

class Content extends Component {
  state = {
    educationClicks: 0,
    hobbyClicks: 0,
  };

  handleEducationClick = () => {
    this.setState((state) => ({ educationClicks: state.educationClicks + 1 }));
  };

  handleHobbyClick = () => {
    this.setState((state) => ({ hobbyClicks: state.hobbyClicks + 1 }));
  };

  render() {
    const { educationClicks, hobbyClicks } = this.state;

    return (
      <>
        <p>Місце народження: 28 грудня 2006 року, м. Київ.</p>

        <p
          className="clickable"
          style={pickColors(educationClicks, BLUE, GREEN)}
          onClick={this.handleEducationClick}
        >
          Освіта: Закінчив гімназію №323 у місті Києві. Зараз навчаюсь на 3
          курсі Національного технічного університету України «Київський
          політехнічний інститут імені Ігоря Сікорського» за спеціальністю 126
          «Інформаційні системи та технології».
        </p>

        <h2
          className="clickable"
          style={pickColors(hobbyClicks, GREEN, BLUE)}
          onClick={this.handleHobbyClick}
        >
          Хобі
        </h2>
        <ul>
          <li>Настільний теніс</li>
          <li>Чаювання</li>
          <li>Риболовля</li>
        </ul>

        <h2>Улюблені фільми</h2>
        <ol>
          <li>«Кіборги»</li>
          <li>«Інтерстеллар»</li>
          <li>«Одіссея»</li>
          <li>«Джентльмени»</li>
        </ol>

        <h2>Улюблене місто</h2>
        <p>
          Найбільше з усіх міст, де мені довелося побувати, запам'ятався Рим —
          столиця Італії з понад двохтисячолітньою історією, де античні руїни
          сусідять із затишними вуличками сучасного мегаполіса. Колізей,
          Пантеон, Ватикан і фонтан Треві справляють неповторне враження, а
          тепла атмосфера міста робить його одним із найкращих місць для
          подорожей.
        </p>
      </>
    );
  }
}

export default Content;
