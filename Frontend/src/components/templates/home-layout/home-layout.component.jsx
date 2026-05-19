import { Navbar } from "../../organisms/navbar/navbar.component";
import { EventGrid } from "../../organisms/eventGrid/eventGrid.component";
import { Footer } from "../../molecules/footer/footer.component";
import { Avatar } from "../../atoms/avatar/avatar.component";
import { Heading } from "../../atoms/heading/heading.component";
import './home-layout.component.scss'

const HomeLayout = ({ usuario, eventos }) => {
  return (
    <div>
      <Navbar />

      <section className="section-welcome">
        <div className="head-nome">
          <div className="photo-user">
            <Avatar src={usuario?.imagem || "/logo.ico"} alt="photo-user" />
          </div>
          <div className="container-nome">
            <Heading level={3} className="nome-user">
              {usuario
                ? `Bem-Vindo(a) de volta, ${usuario.nome}`
                : "Bem-Vindo(a), visitante!"}
            </Heading>
          </div>
        </div>
      </section>

      <div className="container mt-5 mb-4">
        <Heading level={1} className="my-3">
          Eventos
        </Heading>
        <hr className="my-3" />
        <EventGrid events={eventos} />
      </div>

      <Footer />
    </div>
  );
};

export default HomeLayout;