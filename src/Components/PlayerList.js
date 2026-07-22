import React from 'react';
import Player from './Player';
import Players from './Players';

const PlayerList = () => {
  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#ecf0f1',
    minHeight: '100vh'
  };

  const titleStyle = {
    width: '100%',
    textAlign: 'center',
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: '#3498db',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}> Joueurs FIFA 2026</h1>
      {Players.map(player => (
        <Player
          key={player.id}
          {...player} // Utilisation de l'opérateur spread pour passer toutes les props
        />
      ))}
    </div>
  );
};

export default PlayerList;