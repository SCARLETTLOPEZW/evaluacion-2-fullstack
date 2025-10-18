import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import BrewCalculator from '../components/BrewCalculator';

const Home = () => {
  return (
    <Container>
      <Row className="my-4">
        <Col md={8}>
          <h1>Bienvenidos a Aroma Perfecto</h1>
          <p>20 años de pasión por el café de especialidad. Compra, reserva catas y aprende con nuestros cursos.</p>
          <p>
            <Button as={Link} to="/productos" variant="primary">Ver Catálogo</Button>{' '}
            <Button as={Link} to="/experiencias" variant="outline-primary">Reservar Cata</Button>
          </p>
        </Col>
        <Col md={4}>
          <BrewCalculator />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;