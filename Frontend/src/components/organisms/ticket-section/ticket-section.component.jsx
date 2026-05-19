import { Container, Row, Col, Card } from "react-bootstrap";
import { TicketForm } from "../../molecules/ticket-form/ticket-form.component";
import "./ticket-section.component.scss"

export const TicketSection = () => {
  const evento = {
    nome: "Rock in Rio",
    data: "13 de Setembro, 2025",
    localizacao: "Rio de Janeiro",
    preco: "150,00",
  };

  const handleFinalizePurchase = (quantidade) => {
    const total = (quantidade * parseFloat(evento.preco)).toFixed(2);
    alert(`Compra finalizada com sucesso!\nTotal: R$ ${total}`);
  };

  return (
    <div className="ticket-section-full">
      <Container className="h-100 d-flex align-items-center justify-content-center">
        <Row className="w-100">
          <Col md={8} className="mx-auto">
            <Card className="w-100">
              <Card.Body>
                <h2 className="text-center mb-4">Compra de Ingressos</h2>
                <TicketForm
                  evento={evento}
                  onFinalize={handleFinalizePurchase}
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
