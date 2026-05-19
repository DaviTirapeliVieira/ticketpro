import { Input } from "../../atoms/input/input.component";
import { Button } from "../../atoms/button/button.component";
import { ErrorMessage } from "../../atoms/error-message/error-menssage.component";
import "./sign-up.component.scss";

export const SignUpForm = ({
  nome,
  setNome,
  email,
  setEmail,
  password,
  setPassword,
  error,
  onSubmit,
  onSwitch,
}) => (
  <>
    <h2>Cadastro</h2>
    <form className="cadastro-form" onSubmit={onSubmit}>
      <Input
        type="text"
        className="form-control rounded-3"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome Completo"
        id="nome-user"
      />
      <ErrorMessage message={error.nome} />

      <Input
        type="email"
        className="form-control rounded-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
        id="emailSignUp"
      />
      <ErrorMessage message={error.emailCadastro} />

      <Input
        type="password"
        className="form-control rounded-3"
        value={password || ""}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        id="passwordSignUp"
      />
      <ErrorMessage message={error.senhaCadastro} />

      <Button type="submit">Cadastrar</Button>
    </form>
    <p className="signup-link">
      Já tem conta?{" "}
      <button className="btn-mov" onClick={onSwitch}>
        Entrar
      </button>
    </p>
  </>
);
