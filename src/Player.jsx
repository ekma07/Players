import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

const Player = ({ name, team, nationality, jerseyNumber, age, image, imagePosition }) => {
  const handleImageError = (event) => {
    event.currentTarget.src = 'https://via.placeholder.com/300x200?text=Image+indisponible';
    event.currentTarget.alt = `${name} (image indisponible)`;
  };

  return (
    <Card style={{ width: '18rem', margin: '10px', textAlign: 'center' }}>
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        loading="lazy"
        onError={handleImageError}
        style={{ width: '100%', height: '200px', objectFit: 'cover', objectPosition: imagePosition || 'center' }}
      />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe:</strong> {team} <br />
          <strong>Nationalité:</strong> {nationality} <br />
          <div className="badge-group">
            <span className="badge-chip">
              <span>#{jerseyNumber}</span>
            </span>
            <span className="badge-chip badge-chip--secondary">
              <span>{age} ans</span>
            </span>
          </div>
        </Card.Text>
        <Button variant="primary" type="button" aria-label={`Voir le profil de ${name}`}>
          Voir Profil
        </Button>
      </Card.Body>
    </Card>
  );
};

// Props par défaut
Player.defaultProps = {
  name: "Inconnu",
  team: "Aucune",
  nationality: "Indéterminée",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300x200?text=Joueur"
};

export default Player;
