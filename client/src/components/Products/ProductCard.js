import React, { useState } from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getImageUrl } from '../../services/productService';

const ProductCard = ({ product, onEdit, onDelete, onTogglePublish }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const images = product.images || [];

  return (
    <div className="product-card" id={`product-card-${product._id}`}>
      <div className="product-card-image">
        {images.length > 0 ? (
          <>
            <img src={getImageUrl(images[currentImage])} alt={product.name} />
            {images.length > 1 && (
              <div className="carousel-dots">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={`carousel-dot ${i === currentImage ? 'active' : ''}`}
                    onClick={() => setCurrentImage(i)}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="no-image">📦</div>
        )}
      </div>

      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <div className="product-detail-row">
          <span className="product-detail-label">Product type -</span>
          <span className="product-detail-value">
            <span className="tag">{product.productType}</span>
          </span>
        </div>
        <div className="product-detail-row">
          <span className="product-detail-label">Quantity Stock -</span>
          <span className="product-detail-value">{product.quantityStock}</span>
        </div>
        <div className="product-detail-row">
          <span className="product-detail-label">MRP-</span>
          <span className="product-detail-value">₹ {product.mrp}</span>
        </div>
        <div className="product-detail-row">
          <span className="product-detail-label">Selling Price -</span>
          <span className="product-detail-value">₹ {product.sellingPrice}</span>
        </div>
        <div className="product-detail-row">
          <span className="product-detail-label">Brand Name -</span>
          <span className="product-detail-value">{product.brandName}</span>
        </div>
        <div className="product-detail-row">
          <span className="product-detail-label">Total Number of images -</span>
          <span className="product-detail-value">{images.length}</span>
        </div>
        <div className="product-detail-row">
          <span className="product-detail-label">Exchange Eligibility -</span>
          <span className="product-detail-value">{product.exchangeEligibility ? 'YES' : 'NO'}</span>
        </div>
      </div>

      <div className="product-card-actions">
        {product.isPublished ? (
          <button className="btn btn-success" onClick={() => onTogglePublish(product._id)}>
            Unpublish
          </button>
        ) : (
          <button className="btn btn-primary" onClick={() => onTogglePublish(product._id)}>
            Publish
          </button>
        )}
        <button className="btn btn-outline" onClick={() => onEdit(product)}>
          <FiEdit2 size={14} /> Edit
        </button>
        <button className="btn-icon" onClick={() => onDelete(product._id)} title="Delete">
          <FiTrash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
