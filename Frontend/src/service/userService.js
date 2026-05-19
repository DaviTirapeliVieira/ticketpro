import api from "./api";

const UserService = {
  create: (data) =>
    api.post("/usuarioModel.php", { operacao: "create", ...data }),

  list: () => api.post("/usuarioModel.php", { operacao: "read" }),

  update: (data) =>
    api.post("/usuarioModel.php", { operacao: "update", ...data }),

  remove: (id) =>
    api.post("/usuarioModel.php", { operacao: "delete", IDUSUARIO: id }),

  login: async ({ email, senha }) => {
    const { data } = await api.post("/loginModal.php", {
      email,
      senha,
    });
    console.log("Dados recebidos:", data);
    return data;
  },
};

export default UserService;
