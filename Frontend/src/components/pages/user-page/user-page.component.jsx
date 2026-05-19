import { useEffect, useState } from "react";
import UserService from "../../../service/userService";
import UserLayout from "../../templates/user-layout/user-layout.component";

const User = () => {
  const [activeTab, setActiveTab] = useState("eventos");
  const [usuario, setUsuario] = useState(null);
  const [eventos, setEventos] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const usuarioLocal = localStorage.getItem("usuario");
    if (usuarioLocal) {
      const userData = JSON.parse(usuarioLocal);
      setUsuario(userData);
    }
  }, []);

  return (
    <UserLayout
      user={usuario}
      eventos={eventos}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      error={error}
    />
  );
};

export default User;
