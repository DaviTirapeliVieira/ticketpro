import Image from "../../atoms/image-component/image.component";
import { Button } from "../../atoms/button/button.component";
import EventDescription from "../../molecules/event-description/event-description.component";
import "./event-details.component.scss";

const EventDetails = ({ evento }) => (
  <div className="container">
    <h1>{evento.titulo}</h1>
    <Image src={evento.imagem} alt={evento.titulo} className="img-fluid" />
    <EventDescription
      descricao={evento.descricao}
      data={evento.data}
      local={evento.local}
      categoria={evento.categoria}
      valor={evento.valor}
      classificacao={evento.classificacao}
    />
    <Button className="add-to-cart-btn">Comprar Ingresso</Button>
  </div>
);

export default EventDetails;
