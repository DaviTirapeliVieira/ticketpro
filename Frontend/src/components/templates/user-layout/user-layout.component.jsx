import { Navbar } from "../../organisms/navbar/navbar.component";
import { UserHeader } from "../../organisms/user-header/user-header.component";
import { EventList } from "../../organisms/event-list/event-list.component";
import { Button } from "../../atoms/button/button.component";
import "./user-layout.component.scss"

const UserLayout = ({ user, eventos, activeTab, setActiveTab, error }) => (
  <div>
    <Navbar />
    <div className="container-usuario">
      <UserHeader user={user} />

      <div className="btn-eventos">
        <Button
          className={`btn-c-c ${activeTab === "eventos" ? "active" : ""}`}
          onClick={() => setActiveTab("eventos")}
        >
          Eventos
        </Button>
      </div>

      {error && <div className="erro-api">{error}</div>}

      {activeTab === "eventos" && <EventList eventos={eventos} />}
    </div>
  </div>
);

export default UserLayout;
