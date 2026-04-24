import React, { useState, useEffect, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';
import ProductCard from '../components/Products/ProductCard';
import ProductModal from '../components/Products/ProductModal';
import { getProducts, createProduct, updateProduct, deleteProduct, togglePublish } from '../services/productService';
import '../styles/products.css';

const ProductsPage = () => {
  const { searchQuery } = useOutletContext();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getProducts(searchQuery);
      setProducts(data.products || []);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const debounce = setTimeout(() => fetchProducts(), 300);
    return () => clearTimeout(debounce);
  }, [fetchProducts]);

  const handleCreate = async (formData) => {
    setSaving(true);
    try {
      await createProduct(formData);
      toast.success('Product created successfully!');
      setModalOpen(false);
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create product');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (formData) => {
    setSaving(true);
    try {
      await updateProduct(editingProduct._id, formData);
      toast.success('Product updated successfully!');
      setEditingProduct(null);
      setModalOpen(false);
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteProduct(deleteId);
      toast.success('Product deleted!');
      setDeleteId(null);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleTogglePublish = async (id) => {
    try {
      const data = await togglePublish(id);
      toast.success(data.message);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to update publish status');
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Products</h1>
        <button className="btn btn-primary" onClick={openAddModal} id="add-product-btn">
          <FiPlus /> Add a Product
        </button>
      </div>

      {loading ? (
        <div className="empty-state">
          <p>Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h2>{searchQuery ? 'No products found' : 'No products yet'}</h2>
          <p>{searchQuery ? 'Try a different search term' : 'Add your first product to get started'}</p>
          {!searchQuery && (
            <button className="btn btn-primary" onClick={openAddModal}>
              <FiPlus /> Add Product
            </button>
          )}
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product._id}
              product={product}
              onEdit={openEditModal}
              onDelete={setDeleteId}
              onTogglePublish={handleTogglePublish}
            />
          ))}
        </div>
      )}

      <ProductModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingProduct(null); }}
        onSubmit={editingProduct ? handleUpdate : handleCreate}
        product={editingProduct}
        loading={saving}
      />

      {deleteId && (
        <div className="delete-confirm-overlay" onClick={() => setDeleteId(null)}>
          <div className="delete-confirm" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Product?</h3>
            <p>Are you sure you want to delete this product? This action cannot be undone.</p>
            <div className="delete-confirm-actions">
              <button className="btn btn-outline" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleDelete} style={{ background: 'var(--error-red)' }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
