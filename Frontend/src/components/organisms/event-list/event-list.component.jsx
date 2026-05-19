import { EventCard } from "../../molecules/eventCard/eventCard.component";

export const EventList = ({ eventos }) => (
  <div className="eventos">
    {eventos.map((evento, index) => (
      <EventCard
        key={index}
        image={evento.image}
        title={evento.title}
        description={evento.description}
        progress={evento.progress}
      />
    ))}
  </div>
);
