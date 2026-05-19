import { Footer } from "../../molecules/footer/footer.component";
import { Navbar } from "../../organisms/navbar/navbar.component";
import EventDetails from "../../organisms/event-details/event-details.component";

const EventLayout = ({ evento }) => (
  <div>
    <Navbar />
    <EventDetails evento={evento} />
    <Footer />
  </div>
);

export default EventLayout;
