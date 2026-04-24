import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts } from '../services/productService';
import { FiPlus, FiPackage } from 'react-icons/fi';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" style={{ animation: 'pulse 1.5s infinite' }}>
          <FiPackage />
        </div>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div>
        <div className="page-header">
          <h1 className="page-title">Home</h1>
        </div>
        <div className="empty-state">
          <div className="empty-state-icon">
            <FiPackage />
          </div>
          <h2>No products yet</h2>
          <p>
            You haven't added any products yet. Click on the button below to add your first product and start connecting store to market anytime.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/products')} id="home-add-product-btn">
            <FiPlus /> Add Product
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Home</h1>
      </div>
      <div style={{ background: 'var(--bg-white)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Welcome to Productr!</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '14px' }}>
              You have {products.length} product{products.length !== 1 ? 's' : ''} in your catalog. Start connecting store to market anytime.
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>
            <FiPackage /> View Products
          </button>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px'
        }}>
          <div style={{ background: 'var(--primary-blue-light)', borderRadius: 'var(--radius-md)', padding: '20px' }}>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Total Products</p>
            <h3 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--primary-blue)', marginTop: '4px' }}>{products.length}</h3>
          </div>
          <div style={{ background: '#E8F5E9', borderRadius: 'var(--radius-md)', padding: '20px' }}>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Published</p>
            <h3 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--success-green)', marginTop: '4px' }}>{products.filter(p => p.isPublished).length}</h3>
          </div>
          <div style={{ background: '#FFF3E0', borderRadius: 'var(--radius-md)', padding: '20px' }}>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Unpublished</p>
            <h3 style={{ fontSize: '28px', fontWeight: 700, color: '#E8A838', marginTop: '4px' }}>{products.filter(p => !p.isPublished).length}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
