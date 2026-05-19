import Avatar from "../atoms/Avatar";
import { Text } from "../../atoms/text/text.component";
import { Heading } from "../../atoms/heading/heading.component";

const EventCard = ({ image, title, description, progress }) => (
  <div className="card-evento">
    <div className="imagem-evento">
      <Avatar src={image} alt={title} />
      <span className="progresso">{progress}</span>
    </div>
    <div className="info-evento">
      <Heading level={3}>{title}</Heading>
      <Text>{description}</Text>
    </div>
  </div>
);

export default EventCard;
