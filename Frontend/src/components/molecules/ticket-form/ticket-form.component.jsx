import { useState } from "react";
import { Button } from "../../atoms/button/button.component";
import { Col, Row, Form } from "react-bootstrap";
import "./ticket-form.component.scss";

export const TicketForm = ({ evento }) => {
  const [quantidade, setQuantidade] = useState(1);

  const handleQuantidadeChange = (e) => {
    setQuantidade(e.target.value);
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <Row>
        <Col md={12}>
          <h3>{evento.nome}</h3>
          <p>
            <strong>Data:</strong> {evento.data}
          </p>
          <p>
            <strong>Local:</strong> {evento.localizacao}
          </p>
          <p>
            <strong>Valor por ingresso:</strong> R${evento.preco}
          </p>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group controlId="quantidade">
            <Form.Label>Quantidade de Ingressos</Form.Label>
            <Form.Control
              type="number"
              value={quantidade}
              onChange={handleQuantidadeChange}
              min="1"
              max="10"
            />
          </Form.Group>
        </Col>
      </Row>
      <div className="mt-3">
        {" "}
        <Button type="submit">Comprar</Button>
      </div>
    </form>
  );
};
