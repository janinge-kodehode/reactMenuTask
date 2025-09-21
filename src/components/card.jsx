function Card({ item, onClose }) {
  return (
    <div className="card">
      <button className="close-btn" onClick={onClose}>
        ✕
      </button>
      <h2 className="card-title">{item.title}</h2>
      <p className="card-price">{item.price}Kr</p>
      <p className="card-category">{item.category}</p>
      <h3 className="card-subtitle">Ingredients:</h3>
      <ul className="ingredients">
        {item.ingredients.map((ing, idx) => (
          <li key={idx}>• {ing}</li>
        ))}
      </ul>
    </div>
  );
}

export default Card;
