import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";
import Image from "./components/Image.jsx";
import colosseum from "./assets/rome-colosseum.jpg";
import arches from "./assets/rome-arches.jpg";
import "./App.css";

function App() {
  return (
    <>
      <Header name="Пустоляков Дмитро Євгенійович" />
      <main>
        <Content />
        <Image
          link="https://www.turismoroma.it/"
          src={colosseum}
          alt="Колізей у Римі"
          extraSrc={arches}
          extraAlt="Аркади Колізею зблизька"
        />
      </main>
    </>
  );
}

export default App;
