import { LoginForm } from "../../molecules/login-form/login-form.component";
import { SignUpForm } from "../../molecules/sign-up-form/sign-up-form.component";

export const AuthSwitcher = ({
  isLogin,
  toggleLogin,
  loginProps,
  signUpProps,
}) => (
  <>
    <div
      className={`form-container form-login ${
        isLogin ? "active-form" : "inactive-form"
      }`}
    >
      <LoginForm {...loginProps} onSwitch={toggleLogin} />
    </div>

    <div
      className={`form-container form-cadastro ${
        !isLogin ? "active-form" : "inactive-form"
      }`}
    >
      <SignUpForm {...signUpProps} onSwitch={toggleLogin} />
    </div>
  </>
);
