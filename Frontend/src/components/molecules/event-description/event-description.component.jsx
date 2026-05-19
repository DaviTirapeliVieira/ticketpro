import { Text, StrongText } from "../../atoms/text/text.component";

const EventDescription = ({
  descricao,
  data,
  local,
  categoria,
  valor,
  classificacao,
}) => (
  <>
    <Text>{descricao}</Text>
    <StrongText label="Data:" value={data} />
    <StrongText label="Local:" value={local} />
    <StrongText label="Categoria:" value={categoria} />
    <StrongText label="Valor:" value={valor} />
    <StrongText label="Classificação:" value={classificacao} />
  </>
);

export default EventDescription;
