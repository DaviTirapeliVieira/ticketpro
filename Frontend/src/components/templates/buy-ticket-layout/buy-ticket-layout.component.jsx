import { Navbar } from "../../organisms/navbar/navbar.component";
import { TicketSection } from "../../organisms/ticket-section/ticket-section.component";

export const BuyTicketLayout = () => {
  return (
    <>
      <Navbar />
      <div>
        <TicketSection />
      </div>
    </>
  );
};
