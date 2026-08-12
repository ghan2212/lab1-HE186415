import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

function ProductCard({ product }) {
  if (!product) return null;

  const isOutOfStock = product.stock <= 0;

  // Function to format price to VND style like "199.000đ"
  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + 'đ';
  };

  // Helper to determine status badge color
  const getStatusBadgeBg = (status) => {
    switch (status) {
      case 'Hàng mới':
        return 'success';
      case 'Giảm giá':
        return 'danger';
      case 'Hàng hot':
        return 'warning';
      default:
        return 'primary';
    }
  };

  return (
    <Card className="h-100 shadow-sm border-0 position-relative">
      {product.status && (
        <Badge
          bg={getStatusBadgeBg(product.status)}
          className="position-absolute"
          style={{ top: '10px', left: '10px', zIndex: 1 }}
        >
          {product.status}
        </Badge>
      )}
      <div style={{ height: '300px', overflow: 'hidden' }}>
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          style={{ objectFit: 'cover', height: '100%', width: '100%' }}
        />
      </div>
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="fw-semibold text-dark fs-5 mb-2">
            {product.name}
          </Card.Title>
          <Card.Text className="text-primary fw-bold fs-5 mb-3">
            {formatPrice(product.price)}
          </Card.Text>
        </div>
        <div className="d-grid mt-2">
          <Button
            variant="primary"
            disabled={isOutOfStock}
            className="fw-bold"
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to cart'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
