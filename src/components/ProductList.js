import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';

function ProductList({ products = [] }) {
  return (
    <section id="products" className="py-5 bg-light">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold text-uppercase" style={{ letterSpacing: '2px' }}>Featured Products</h2>
          <div className="mx-auto my-3" style={{ width: '60px', height: '3px', backgroundColor: '#0d6efd' }}></div>
          <p className="text-muted">
            Choose your favorite products from our summer collection.
          </p>
        </div>

        <Row className="g-4">
          {products.map((product) => (
            <Col key={product.id} md={4} sm={6} xs={12}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default ProductList;
