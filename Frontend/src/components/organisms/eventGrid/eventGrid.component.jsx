import { Link } from "react-router-dom";
import { EventCard } from "../../molecules/eventCard/eventCard.component";

export const EventGrid = ({ events }) => {
  return (
    <div className="row px-4">
      {events.map((evento) => (
        <div key={evento.id} className="col-md-4 mt-2">
          <Link to={`/event/${evento.id}`}>
            <EventCard event={evento} />
          </Link>
        </div>
      ))}
    </div>
  );
};
