import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer id="contact" className="bg-light text-dark py-4 border-top mt-auto">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} className="text-center">
            <h5 className="fw-bold mb-3 text-secondary text-uppercase" style={{ letterSpacing: '1px' }}>
              Student Information
            </h5>
            <div className="d-inline-block text-start border rounded p-3 bg-white shadow-sm">
              <p className="mb-2"><strong>Student Name:</strong> Nguyễn Thế Hằng</p>
              <p className="mb-2"><strong>Student ID:</strong> HE186415</p>
              <p className="mb-2"><strong>Class Name:</strong> SE1801</p>
              <p className="mb-0"><strong>Email Address:</strong> hangnthe186415@fpt.edu.vn</p>
            </div>
            <p className="text-muted mt-3 mb-0" style={{ fontSize: '0.85rem' }}>
             2026 E-Store. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
