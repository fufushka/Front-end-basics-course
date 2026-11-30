function GoodsCard({ photo, name, price }) {
  return (
    <article className="card">
      <img src={photo} alt={name} width="160" height="160" />
      <h2>{name}</h2>
      <p className="price">{price.toLocaleString("uk-UA")} грн</p>
    </article>
  );
}

export default GoodsCard;
