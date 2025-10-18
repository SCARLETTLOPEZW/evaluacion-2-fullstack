import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';

const Subscription = () => {
  const { isAuthenticated } = useAuth();
  const PLANES = [
    { id:'basico', nombre:'Plan Básico', precio:15000, descripcion:'250g mensuales' },
    { id:'premium', nombre:'Plan Premium', precio:25000, descripcion:'500g + cata mensual' }
  ];

  return (
    <Container>
      <h2 className="my-3">Suscripciones</h2>
      <Row>
        {PLANES.map(p => (
          <Col key={p.id} md={6}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>{p.nombre}</Card.Title>
                <Card.Text>{p.descripcion}</Card.Text>
                <div className="fw-bold">${p.precio} CLP / mes</div>
                <Button disabled={!isAuthenticated} className="mt-2">
                  {isAuthenticated ? 'Suscribirse' : 'Inicia sesión para suscribirte'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Subscription;