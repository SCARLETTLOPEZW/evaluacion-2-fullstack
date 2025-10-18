import React, { useState } from 'react';
import { Container, Card, Button, Modal, Form } from 'react-bootstrap';

const Experiences = () => {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', date:'' });

  const reservar = (e) => {
    e.preventDefault();
    setShow(false);
    alert('Reserva enviada. Revisar disponibilidad en la administración.');
  };

  return (
    <Container>
      <h2 className="my-3">Experiencias y Catas</h2>
      <Card className="mb-3">
        <Card.Body>
          <Card.Title>Cata Mensual</Card.Title>
          <Card.Text>Participa de nuestras catas guiadas. Cupos limitados.</Card.Text>
          <Button onClick={() => setShow(true)}>Reservar</Button>
        </Card.Body>
      </Card>

      <Modal show={show} onHide={() => setShow(false)}>
        <Form onSubmit={reservar}>
          <Modal.Header closeButton><Modal.Title>Reservar Cata</Modal.Title></Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-2">
              <Form.Label>Nombre</Form.Label>
              <Form.Control required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Fecha</Form.Label>
              <Form.Control required type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShow(false)}>Cancelar</Button>
            <Button type="submit" variant="primary">Enviar Reserva</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Experiences;