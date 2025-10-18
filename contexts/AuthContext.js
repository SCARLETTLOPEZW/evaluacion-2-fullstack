import React, { useState } from 'react';
import { Card, Form, Button } from 'react-bootstrap';
import './BrewCalculator.css';

const BrewCalculator = () => {
    const [params, setParams] = useState({
        metodo: '',
        cantidadCafe: 0
    });

    const proporciones = {
        'Espresso': 1/2,
        'V60': 1/16,
        'Chemex': 1/17,
        'Prensa Francesa': 1/15,
        'Aeropress': 1/13
    };

    const calcularAgua = () => {
        const proporcion = proporciones[params.metodo];
        return params.cantidadCafe * (1/proporcion);
    };

    return (
        <Card className="calculator-card">
            <Card.Header>Calculadora de Preparación</Card.Header>
            <Card.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Método de Preparación</Form.Label>
                        <Form.Select
                            value={params.metodo}
                            onChange={(e) => setParams({...params, metodo: e.target.value})}
                        >
                            <option value="">Seleccione un método</option>
                            {Object.keys(proporciones).map(metodo => (
                                <option key={metodo} value={metodo}>{metodo}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Cantidad de Café (gramos)</Form.Label>
                        <Form.Control
                            type="number"
                            value={params.cantidadCafe}
                            onChange={(e) => setParams({...params, cantidadCafe: Number(e.target.value)})}
                        />
                    </Form.Group>

                    {params.metodo && params.cantidadCafe > 0 && (
                        <div className="result-box">
                            <p>Para preparar tu café necesitarás:</p>
                            <h3>{calcularAgua()}ml de agua</h3>
                        </div>
                    )}
                </Form>
            </Card.Body>
        </Card>
    );
};

export default BrewCalculator;