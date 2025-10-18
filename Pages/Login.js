import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:'', isBarista:false, promoCode:'', isPremium:false });

  const submit = (e) => {
    e.preventDefault();
    login(form);
    navigate('/');
  };

  return (
    <Container>
      <h2 className="my-3">Iniciar / Registrar</h2>
      <Form onSubmit={submit}>
        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Check type="checkbox" label="Soy barista (20% descuento en café verde y equipamiento)" checked={form.isBarista} onChange={e => setForm({...form, isBarista: e.target.checked})} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Código promocional (15% AROMA20)</Form.Label>
          <Form.Control value={form.promoCode} onChange={e => setForm({...form, promoCode: e.target.value})} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Check type="checkbox" label="Suscriptor premium (cata gratuita mensual)" checked={form.isPremium} onChange={e => setForm({...form, isPremium: e.target.checked})} />
        </Form.Group>
        <Button type="submit">Entrar / Registrar</Button>
      </Form>
    </Container>
  );
};

export default Login;