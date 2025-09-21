function Menu({ items, onSelect }) {
  return (
    <ul className="menu-list">
      {items.map((item) => (
        <li key={item.id} onClick={() => onSelect(item)} className="menu-item">
          {item.title}
        </li>
      ))}
    </ul>
  );
}

export default Menu;
