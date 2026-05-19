import { AuthSwitcher } from "../../organisms/auth-switcher/auth-switcher.component";
import "./auth-layout.component.scss"

const AuthLayout = ({
  isLogin,
  toggleLogin,
  loginProps,
  signUpProps,
}) => (
  <div className="container-screen">
    <div className="container-sobreposto">
      <div className="container-imagem">
        <img src="/paisagem.png" alt="imagem" />
      </div>
    </div>
    <div className="formulario-conteiner">
      <a href="/" className="form-logo">
        <img src="/ticketPro.png" alt="Logo" />
      </a>
      <AuthSwitcher
        isLogin={isLogin}
        toggleLogin={toggleLogin}
        loginProps={loginProps}
        signUpProps={signUpProps}
      />
    </div>
  </div>
);

export default AuthLayout;