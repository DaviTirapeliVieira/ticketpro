import { Link } from "react-router-dom";
import { Avatar } from "../../atoms/avatar/avatar.component";
import { Button } from "../../atoms/button/button.component";
import UserInfo from "../../molecules/user-info/user-info.component";

export const UserHeader = ({ user }) => (
  <div className="header-perfil">
    <UserInfo role={user?.role} nome={user?.nome} email={user?.email} />
    <div className="box-usuario">
      <div className="avatar-usuario">
        <Avatar src="/paisagem.png" alt="Usuário" className="user-photo" />
      </div>
      <Link to="*">
        <Button className="button-editor">Editar perfil</Button>
      </Link>
    </div>
  </div>
);
