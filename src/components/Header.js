import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';

function Header({ cartQuantity = 0 }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold d-flex align-items-center">
             <img src={'/Images/logo.jpg'} style={{ height: "50px", objectFit: "contain" }} className="d-inline-block align-top rounded" alt="Brand Logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto">
            <Nav.Link href="#home" className="px-3">Home</Nav.Link>
            <Nav.Link href="#products" className="px-3">Products</Nav.Link>
            <Nav.Link href="#men" className="px-3">Men</Nav.Link>
            <Nav.Link href="#women" className="px-3">Women</Nav.Link>
            <Nav.Link href="#contact" className="px-3">Contact</Nav.Link>
          </Nav>

          <Nav>
            <Nav.Link href="#cart" className="position-relative d-flex align-items-center">
              <FaShoppingCart size={20} />
              <Badge bg="danger" pill className="ms-1">
                {cartQuantity}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;


