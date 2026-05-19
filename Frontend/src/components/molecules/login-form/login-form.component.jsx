import { Input } from "../../atoms/input/input.component";
import { Button } from "../../atoms/button/button.component";
import { ErrorMessage } from "../../atoms/error-message/error-menssage.component";
import "./login-form.component.scss";

export const LoginForm = ({
  email,
  setEmail,
  password,
  setPassword,
  error,
  onSubmit,
  onSwitch,
}) => (
  <>
    <h2>Login</h2>
    <form className="login-form" onSubmit={onSubmit}>
      <Input
        type="email"
        className="form-control rounded-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
        id="emailLogin"
        nameInput="user_email"
      />
      <ErrorMessage message={error.emailLogin} />

       <Input
        type="password"
        className="form-control rounded-3"
        value={password || ""}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        id="passwordLogin"
        nameInput="user_password"
      />
      <ErrorMessage message={error.senhaLogin} />

      <Button type="submit">Entrar</Button>
    </form>
    <p className="signup-link">
      Não tem conta?{" "}
      <button className="btn-mov" onClick={onSwitch}>
        Cadastre-se
      </button>
    </p>
  </>
);
