import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../../../service/userService";
import AuthLayout from "../../templates/auth-layout/auth-layout.component";

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  // Estados
  const [loginData, setLoginData] = useState({ email: "", senha: "" });
  const [cadastroData, setCadastroData] = useState({
    nome: "",
    email: "",
    senha: "",
    tipo: "1",
  });

  const [errorLogin, setErrorLogin] = useState({});
  const [errorCadastro, setErrorCadastro] = useState({});

  const toggleLogin = () => setIsLogin((prev) => !prev);

  // Helpers
  const validateFields = (fields) =>
    Object.fromEntries(
      Object.entries(fields).map(([key, value]) => [
        key,
        value.trim() ? "" : `Preencha o ${key}`,
      ])
    );

  const extractErrorMessage = (error, defaultMsg) =>
    error?.response?.data?.mensagem ||
    error?.response?.data?.message ||
    error.message ||
    defaultMsg;

  // Handlers
  const handleLogin = async (e) => {
    e.preventDefault();

    const erros = validateFields({
      email: loginData.email,
      senha: loginData.senha,
    });
    setErrorLogin(erros);

    if (Object.values(erros).some(Boolean)) return;

    try {
      const { data } = await UserService.login({
        email: loginData.email,
        senha: loginData.senha,
      });

      if (data) {
        localStorage.setItem("usuario", JSON.stringify(data.usuario));
        navigate("/user");
      } else {
        const mensagem = data.mensagem?.toLowerCase() || "";
        setErrorLogin({
          email: mensagem.includes("e-mail") ? data.mensagem : "",
          senha: mensagem.includes("senha") ? data.mensagem : "",
        });
      }
    } catch (error) {
      const message = extractErrorMessage(error, "Erro ao fazer login");
      const safeMessage = message.toLowerCase();

      setErrorLogin({
        email:
          safeMessage.includes("email") || safeMessage.includes("e-mail")
            ? message
            : "",
        senha: safeMessage.includes("senha") ? message : "",
      });

      console.error("Erro ao fazer login:", message);
    }
  };

  const handleCadastro = async (e) => {
    e.preventDefault();

    const erros = validateFields({
      nome: cadastroData.nome,
      email: cadastroData.email,
      senha: cadastroData.senha,
    });
    setErrorCadastro(erros);

    if (Object.values(erros).some(Boolean)) return;

    try {
      await UserService.create({
        NOMEUSUARIO: cadastroData.nome,
        EMAILUSUARIO: cadastroData.email,
        SENHAUSUARIO: cadastroData.senha,
        TIPOUSUARIO: cadastroData.tipo,
      });

      console.log("Usuário cadastrado com sucesso");
      setIsLogin(true);
    } catch (error) {
      const message = extractErrorMessage(error, "Erro ao cadastrar");
      setErrorCadastro({
        nome: message.includes("nome") ? message : "",
        email: message.includes("email") ? message : "",
        senha: message.includes("senha") ? message : "",
      });
    }
  };

  return (
    <AuthLayout
      isLogin={isLogin}
      toggleLogin={toggleLogin}
      loginProps={{
        email: loginData.email,
        setEmail: (val) => setLoginData((prev) => ({ ...prev, email: val })),
        password: loginData.senha,
        setPassword: (val) => setLoginData((prev) => ({ ...prev, senha: val })),
        error: errorLogin,
        onSubmit: handleLogin,
      }}
      signUpProps={{
        nome: cadastroData.nome,
        setNome: (val) => setCadastroData((prev) => ({ ...prev, nome: val })),
        email: cadastroData.email,
        setEmail: (val) => setCadastroData((prev) => ({ ...prev, email: val })),
        password: cadastroData.senha,
        setPassword: (val) =>
          setCadastroData((prev) => ({ ...prev, senha: val })),
        error: errorCadastro,
        onSubmit: handleCadastro,
      }}
    />
  );
};

export default LoginPage;
