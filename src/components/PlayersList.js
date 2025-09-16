import players from "../data/players";
import Player from "./Player";
import { Container, Row, Col } from "react-bootstrap";

function PlayersList() {
    return (
        <Container className="py-4">
            <h1 className="mb-4 text-center">FIFA Player Cards</h1>
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {players.map((p) => (
            // Spread all attributes as props. Key uses a stable unique value.
            <Col key={p.jerseyNumber}>
            <Player {...p} />
            </Col>
        ))}
        </Row>
    </Container>
);
}


export default PlayersList;
