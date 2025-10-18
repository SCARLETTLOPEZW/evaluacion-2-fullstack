import React, { useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { PRODUCTOS, CATEGORIAS } from '../utils/data';

const Catalogo = () => {
  const [categoria, setCategoria] = useState('');
  const [query, setQuery] = useState('');

  const lista = PRODUCTOS.filter(p => (categoria ? p.categoria === categoria : true) && (query ? p.nombre.toLowerCase().includes(query.toLowerCase()) : true));

  return (
    <Container>
      <h2 className="my-3">Catálogo</h2>
      <Row className="mb-3">
        <Col md={4}>
          <Form.Select value={categoria} onChange={e => setCategoria(e.target.value)}>
            <option value="">Todas las categorías</option>
            {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
          </Form.Select>
        </Col>
        <Col md={8}>
          <Form.Control placeholder="Buscar por nombre" value={query} onChange={e => setQuery(e.target.value)} />
        </Col>
      </Row>
      <Row>
        {lista.map(p => (
          <Col key={p.codigo} xs={12} md={6} lg={4}>
            <ProductCard product={p} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Catalogo;