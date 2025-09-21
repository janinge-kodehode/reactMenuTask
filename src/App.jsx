import { useState } from 'react';
import { menuData } from './components/menuData';
import Menu from './components/menu';
import Card from './components/card';
import './app.css';

function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="app">
      <h1 className="title">Meny</h1>
      <div className="content">
        <Menu items={menuData} onSelect={setSelectedItem} />
        {selectedItem && (
          <Card item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </div>
    </div>
  );
}

export default App;
