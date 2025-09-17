import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const Contacto = () => {
  return (
    <Container fluid className="py-5">
      <Row className="justify-content-center align-items-center">
        {/* Texto a la izquierda */}
        <Col md={5} className="mb-4 mb-md-0">
          <h2 className="fw-bold">Contactate con nosotros</h2>
          <p>Dejanos tu mensaje y te responderemos a la brevedad.</p>
        </Col>

        {/* Formulario a la derecha */}
        <Col md={6}>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="nombreApellido">
                  <Form.Label>Nombre y Apellido</Form.Label>
                  <Form.Control type="text" placeholder="Tu nombre completo" />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="ejemplo@correo.com" />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3" controlId="telefono">
              <Form.Label>Número de Teléfono</Form.Label>
              <Form.Control type="tel" placeholder="+54 9 11 1234-5678" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="descripcion">
              <Form.Label>Motivo de Contacto</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Escribí tu mensaje aquí..."
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Enviar
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Contacto;
