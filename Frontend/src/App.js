import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./components/pages/home-page/home-page.component.jsx";
import Login from "./components/pages/login-page/login-page.component.jsx";
import Event from "./components/pages/event-page/event-page.component.jsx";
import User from "./components/pages/user-page/user-page.component.jsx";
import BuyTicketPage from "./components/pages/buy-ticket-page/buy-ticket-page.component.jsx";
import NotFound from "./components/pages/not-found-page/not-found-page.component.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/event/:id" element={<Event />} />
        <Route path="/user" element={<User />} />
        <Route path="/buyTicket" element={<BuyTicketPage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
