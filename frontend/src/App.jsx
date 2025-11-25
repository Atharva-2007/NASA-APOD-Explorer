import { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Container,
} from "reactstrap";
import TodayApod from "./views/TodayApod.jsx";
import DateApod from "./views/DateApod.jsx";
import ApodGallery from "./views/ApodGallery.jsx";

export default function App() {
  const [tab, setTab] = useState("today");

  const handleTabClick = (target) => (e) => {
    e.preventDefault();
    setTab(target);
  };

  return (
    <div className="bg-dark text-light min-vh-100 min-vw-100 d-flex flex-column">
      <Navbar
        color="dark"
        dark
        expand="md"
        className="border-bottom border-secondary"
      >
        <Container fluid="md">
          <NavbarBrand href="#" className="fw-bold">
            NASA APOD Explorer
          </NavbarBrand>
          <Nav className="ms-auto" navbar>
            <NavItem>
              <NavLink
                href="#"
                onClick={handleTabClick("today")}
                className={tab === "today" ? "active" : ""}
              >
                Today
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                href="#"
                onClick={handleTabClick("date")}
                className={tab === "date" ? "active" : ""}
              >
                By Date
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                href="#"
                onClick={handleTabClick("gallery")}
                className={tab === "gallery" ? "active" : ""}
              >
                Gallery
              </NavLink>
            </NavItem>
          </Nav>
        </Container>
      </Navbar>

      <div className="flex-grow-1 py-4">
        <Container fluid="md">
          {tab === "today" && <TodayApod />}
          {tab === "date" && <DateApod />}
          {tab === "gallery" && <ApodGallery />}
        </Container>
      </div>

      <footer className="border-top border-secondary text-center py-2">
        <small className="text-muted">
          Data from NASA Astronomy Picture of the Day API
        </small>
      </footer>
    </div>
  );
}
