import React from 'react';
import { Card } from 'react-bootstrap';

const Player = ({
  name = "Joueur inconnu",
  team = "Équipe inconnue",
  nationality = "Nationalité inconnue",
  jerseyNumber = 0,
  age = 0,
  imageUrl = "https://via.placeholder.com/150"
}) => {
  // Styles en ligne
  const cardStyle = {
    width: '18rem',
    margin: '10px',
    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)',
    transition: 'transform 0.3s',
    borderRadius: '10px',
    overflow: 'hidden'
  };

  const imageStyle = {
    height: '200px',
    objectFit: 'cover'
  };

  const cardBodyStyle = {
    padding: '15px',
    backgroundColor: '#f8f9fa'
  };

  const titleStyle = {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#2c3e50'
  };

  const textStyle = {
    marginBottom: '5px',
    color: '#34495e'
  };

  return (
    <Card style={cardStyle}>
      <Card.Img
        variant="top"
        src={imageUrl}
        alt={name}
        style={imageStyle}
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/150";
        }}
      />
      <Card.Body style={cardBodyStyle}>
        <Card.Title style={titleStyle}>{name}</Card.Title>
        <div style={textStyle}>
          <strong>Équipe:</strong> {team}
        </div>
        <div style={textStyle}>
          <strong>Nationalité:</strong> {nationality}
        </div>
        <div style={textStyle}>
          <strong>Numéro:</strong> {jerseyNumber}
        </div>
        <div style={textStyle}>
          <strong>Âge:</strong> {age} ans
        </div>
      </Card.Body>
    </Card>
  );
};

export default Player;