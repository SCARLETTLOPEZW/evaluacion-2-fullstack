import React from 'react';
import { Container, Card, Button } from 'react-bootstrap';

const Courses = () => {
  return (
    <Container>
      <h2 className="my-3">Cursos de Barismo</h2>
      <Card className="mb-3">
        <Card.Body>
          <Card.Title>Barista Básico</Card.Title>
          <Card.Text>Fundamentos del café y métodos de preparación.</Card.Text>
          <Button>Más información</Button>
        </Card.Body>
      </Card>
      <Card className="mb-3">
        <Card.Body>
          <Card.Title>Barista Profesional</Card.Title>
          <Card.Text>Técnicas avanzadas y latte art.</Card.Text>
          <Button>Más información</Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Courses;