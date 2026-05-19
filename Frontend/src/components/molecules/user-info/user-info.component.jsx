import { Text } from "../../atoms/text/text.component";
import { Heading } from "../../atoms/heading/heading.component";

const UserInfo = ({ role, nome, email }) => (
  <div className="user-info">
    <span className="role">{role}</span>
    <Heading level={1} className="nome">
      Olá, {nome || "Visitante"}
    </Heading>
    <Text className="email">{email}</Text>
  </div>
);

export default UserInfo;
