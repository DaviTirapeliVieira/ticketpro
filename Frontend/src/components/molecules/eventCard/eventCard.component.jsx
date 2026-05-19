import "./event.component.scss";

export const EventCard = ({ event }) => {
  return (
    <div className="card">
      <img src={event.imagem} className="card-img-top" alt={event.titulo} />
      <div className="card-body">
        <h5 className="card-title">{event.titulo}</h5>
        <p className="card-text">{event.descricao}</p>
        <small>
          {event.data} - {event.local}
        </small>
      </div>
    </div>
  );
};
