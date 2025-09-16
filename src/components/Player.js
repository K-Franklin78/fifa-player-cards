import PropTypes from "prop-types";
import { Card, Badge } from "react-bootstrap";

// Inline styles (JS object, camelCase)
const cardStyle = {
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 10px 24px rgba(0,0,0,0.12)"
};
const imgStyle = { objectFit: "cover", height: 240 };
const metaStyle = { fontSize: 14, opacity: 0.85 };

function Player({
    name = "Unknown Player",
    team = "Unknown Team",
    nationality = "Unknown",
    jerseyNumber = 0,
    age = 18,
    imageUrl = "https://via.placeholder.com/600x400?text=Player"
}) {
    return (
        <Card style={cardStyle} className="h-100">
        <div className="position-relative">
        <Card.Img variant="top" src={imageUrl} alt={name} style={imgStyle} />
        <Badge
            bg="dark"
            className="position-absolute top-0 end-0 m-2"
            title="Jersey Number"
            >
            #{jerseyNumber}
        </Badge>
        </div>
        <Card.Body>
        <Card.Title className="mb-1">{name}</Card.Title>
        <Card.Subtitle className="text-muted mb-2">{team}</Card.Subtitle>

        <Card.Text style={metaStyle} className="mb-0">
            <strong>Nationality:</strong> {nationality}
        </Card.Text>
        <Card.Text style={metaStyle}>
            <strong>Age:</strong> {age}
        </Card.Text>
        </Card.Body>
    </Card>
);
}

// PropTypes (validation)
Player.propTypes = {
    name: PropTypes.string,
    team: PropTypes.string,
    nationality: PropTypes.string,
    jerseyNumber: PropTypes.number,
    age: PropTypes.number,
    imageUrl: PropTypes.string
};

export default Player;
