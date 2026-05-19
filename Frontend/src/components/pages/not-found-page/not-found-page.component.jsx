import { Heading } from "../../atoms/heading/heading.component";
import { ButtonLink } from "../../atoms/button-link/button-link.component";

const NotFound = () => {
  return (
    <div className="custom-bg text-dark">
      <div className="d-flex align-items-center justify-content-center min-vh-100 px-2">
        <div className="text-center">
          <Heading tag="h1" className="display-1 fw-bold text-dark" children="404" />
          <p className="fs-2 fw-medium mt-4">Foi mal, Página não encontrada</p>
          <p className="mt-4 mb-5">Lamentamos o inconveniente</p>
          <ButtonLink
            to="/"
            className="btn btn-light fw-semibold rounded-pill px-4 py-2 custom-btn text-dark bg-light"
            alt="DEU-RUIM"
            label="Voltar para Home"
          />
        </div>
      </div>
    </div>
  );
};

export default NotFound;
