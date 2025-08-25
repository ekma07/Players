// App.jsx
import React from 'react';
import './App.css';
// Import du composant PlayersList
import PlayersList from './PlayersList';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '20px' }}>Cartes FIFA Players</h1>
      {/* Affiche la liste des joueurs */}
      <PlayersList />
    </div>
  );
}

export default App;