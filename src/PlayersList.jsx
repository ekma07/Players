import React from 'react';
import Player from './Player';
import players from './players';

const PlayersList = () => {
  return (
    <div className="players-grid">
      {players.map((player) => (
        <Player key={`${player.name}-${player.jerseyNumber}`} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;
