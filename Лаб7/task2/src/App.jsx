import GoodsCard from "./components/GoodsCard.jsx";
import goods from "./goods.js";
import "./App.css";

function App() {
  return (
    <>
      <h1>Галерея товарів</h1>
      <p>Усе для настільного тенісу, чаювання й риболовлі.</p>

      <div className="gallery">
        {goods.map((item) => (
          <GoodsCard
            key={item.id}
            photo={item.photo}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </>
  );
}

export default App;
