import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../actions/userActions";
import SearchBox from "./searchBox";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const logoutHandler = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header>
      <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
        <Container>
          <Navbar.Brand as={NavLink} to="/">
            Hostel Management
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            {/* Search box */}
            <SearchBox />

            <Nav className="ms-auto">
              {/* Core navigation */}
              <Nav.Link as={NavLink} to="/dashboard">
                Dashboard
              </Nav.Link>
              <Nav.Link as={NavLink} to="/students">
                Students
              </Nav.Link>
              <Nav.Link as={NavLink} to="/rooms">
                Rooms
              </Nav.Link>

              {/* Dropdown for extra features */}
              <NavDropdown title="More" id="moreMenu">
                <NavDropdown.Item as={NavLink} to="/attendance">
                  Attendance
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/addStudent">
                  Add Student
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/addRoom">
                  Add Room
                </NavDropdown.Item>
                <NavDropdown.Item as={NavLink} to="/analysis">
                  View Analysis
                </NavDropdown.Item>
              </NavDropdown>

              {/* User login/logout */}
              {userInfo ? (
                <NavDropdown title={userInfo.name} id="username">
                  <NavDropdown.Item as={NavLink} to="/profile">
                    Profile
                  </NavDropdown.Item>
                  {userInfo.isAdmin && (
                    <NavDropdown.Item as={NavLink} to="/userList">
                      Users List
                    </NavDropdown.Item>
                  )}
                  <NavDropdown.Item onClick={logoutHandler}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <Nav.Link as={NavLink} to="/login">
                  <i className="fas fa-user"></i> Sign In
                </Nav.Link>
              )}
              <Nav.Link as={NavLink} to="/register">
                Register
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;


