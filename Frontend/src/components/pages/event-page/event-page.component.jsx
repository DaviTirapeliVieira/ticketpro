import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import EventLayout from "../../templates/event-layout/event-layout.component";

const EventosList = [
  {
    id: 1,
    titulo: "Fogos no Rio de Janeiro",
    descricao:
      "Bora celebrar a virada do ano no Rio de Janeiro, ter lembranças incríveis",
    imagem: "/Fogos.jpeg",
    data: "31/12/2025",
    local: "Rio de Janeiro",
    categoria: "Ano Novo",
    valor: "Grátis",
    classificacao: "Livre",
  },
  {
    id: 2,
    titulo: "Rock Rio",
    descricao: "Venha curtir um dos maiores festivais de Rock do Mundo",
    imagem: "/RockRio.png",
    data: "13/09/2025",
    local: "Rio de Janeiro",
    categoria: "Festival de Música",
    valor: "R$ 150,00",
    classificacao: "16+",
  },
  {
    id: 3,
    titulo: "Sertanejo Bom Demais",
    descricao:
      "Brasileiro e Sertanejo, que combinação! Só venham e bora aproveitar",
    imagem: "/Sertanejo.jpg",
    data: "20/10/2025",
    local: "São Paulo",
    categoria: "Show de Música",
    valor: "R$ 80,00",
    classificacao: "12+",
  },
];

const Event = () => {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);

  useEffect(() => {
    const foundEvent = EventosList.find((e) => e.id === parseInt(id));
    setEvento(foundEvent);
  }, [id]);

  if (!evento) return <div>Carregando evento...</div>;

  return <EventLayout evento={evento} />;
};

export default Event;
