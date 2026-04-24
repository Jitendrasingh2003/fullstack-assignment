import React, { useState, useRef } from 'react';
import { FiX, FiUpload } from 'react-icons/fi';
import { getImageUrl } from '../../services/productService';
import '../../styles/modal.css';

const PRODUCT_TYPES = ['Foods', 'Electronics', 'Clothing', 'Beauty', 'Home & Garden', 'Sports', 'Books', 'Other'];

const ProductModal = ({ isOpen, onClose, onSubmit, product, loading }) => {
  const isEdit = !!product;
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: product?.name || '',
    productType: product?.productType || '',
    quantityStock: product?.quantityStock || '',
    mrp: product?.mrp || '',
    sellingPrice: product?.sellingPrice || '',
    brandName: product?.brandName || '',
    exchangeEligibility: product?.exchangeEligibility ? 'Yes' : 'No',
  });

  const [existingImages, setExistingImages] = useState(product?.images || []);
  const [newImages, setNewImages] = useState([]);
  const [newImagePreviews, setNewImagePreviews] = useState([]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter product name';
    if (!formData.productType) errs.productType = 'Please select product type';
    if (!formData.quantityStock && formData.quantityStock !== 0) errs.quantityStock = 'Enter quantity';
    if (!formData.mrp && formData.mrp !== 0) errs.mrp = 'Enter MRP';
    if (!formData.sellingPrice && formData.sellingPrice !== 0) errs.sellingPrice = 'Enter selling price';
    if (!formData.brandName.trim()) errs.brandName = 'Enter brand name';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(prev => [...prev, ...files]);
    const previews = files.map(file => URL.createObjectURL(file));
    setNewImagePreviews(prev => [...prev, ...previews]);
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const removeNewImage = (index) => {
    setNewImages(prev => prev.filter((_, i) => i !== index));
    URL.revokeObjectURL(newImagePreviews[index]);
    setNewImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = new FormData();
    data.append('name', formData.name);
    data.append('productType', formData.productType);
    data.append('quantityStock', formData.quantityStock);
    data.append('mrp', formData.mrp);
    data.append('sellingPrice', formData.sellingPrice);
    data.append('brandName', formData.brandName);
    data.append('exchangeEligibility', formData.exchangeEligibility);
    data.append('existingImages', JSON.stringify(existingImages));
    newImages.forEach(file => data.append('images', file));

    onSubmit(data);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Product' : 'Add Product'}</h2>
          <button className="modal-close" onClick={onClose}><FiX /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Product Name</label>
              <input className={`form-input ${errors.name ? 'error' : ''}`} placeholder="Enter product name" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} id="product-name-input" />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Product Type</label>
              <select className={`form-select ${errors.productType ? 'error' : ''}`} value={formData.productType} onChange={(e) => handleChange('productType', e.target.value)} id="product-type-select">
                <option value="">Select product type</option>
                {PRODUCT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.productType && <p className="form-error">{errors.productType}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Quantity Stock</label>
              <input type="number" className={`form-input ${errors.quantityStock ? 'error' : ''}`} placeholder="Total numbers of Stock available" value={formData.quantityStock} onChange={(e) => handleChange('quantityStock', e.target.value)} id="product-stock-input" />
              {errors.quantityStock && <p className="form-error">{errors.quantityStock}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">MRP</label>
              <input type="number" className={`form-input ${errors.mrp ? 'error' : ''}`} placeholder="Total numbers of Stock available" value={formData.mrp} onChange={(e) => handleChange('mrp', e.target.value)} id="product-mrp-input" />
              {errors.mrp && <p className="form-error">{errors.mrp}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Selling Price</label>
              <input type="number" className={`form-input ${errors.sellingPrice ? 'error' : ''}`} placeholder="Total numbers of Stock available" value={formData.sellingPrice} onChange={(e) => handleChange('sellingPrice', e.target.value)} id="product-price-input" />
              {errors.sellingPrice && <p className="form-error">{errors.sellingPrice}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Brand Name</label>
              <input className={`form-input ${errors.brandName ? 'error' : ''}`} placeholder="Total numbers of Stock available" value={formData.brandName} onChange={(e) => handleChange('brandName', e.target.value)} id="product-brand-input" />
              {errors.brandName && <p className="form-error">{errors.brandName}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Upload Product Images</label>
              {existingImages.length === 0 && newImages.length === 0 ? (
                <div className="image-upload-area" onClick={() => fileInputRef.current?.click()}>
                  <FiUpload size={24} style={{ marginBottom: 8, color: 'var(--text-muted)' }} />
                  <p>Enter Description</p>
                  <p className="browse-link">Browse</p>
                </div>
              ) : (
                <>
                  <div className="image-preview-list">
                    {existingImages.map((img, i) => (
                      <div key={`existing-${i}`} className="image-preview">
                        <img src={getImageUrl(img)} alt={`Product ${i + 1}`} />
                        <button type="button" className="remove-btn" onClick={() => removeExistingImage(i)}>×</button>
                      </div>
                    ))}
                    {newImagePreviews.map((preview, i) => (
                      <div key={`new-${i}`} className="image-preview">
                        <img src={preview} alt={`New ${i + 1}`} />
                        <button type="button" className="remove-btn" onClick={() => removeNewImage(i)}>×</button>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="add-more-photos" onClick={() => fileInputRef.current?.click()}>Add More Photos</button>
                </>
              )}
              <input type="file" ref={fileInputRef} multiple accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
            </div>

            <div className="form-group">
              <label className="form-label">Exchange or return eligibility</label>
              <select className="form-select" value={formData.exchangeEligibility} onChange={(e) => handleChange('exchangeEligibility', e.target.value)} id="product-exchange-select">
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="submit" className="btn btn-primary" disabled={loading} id="product-submit-btn">
              {loading ? 'Saving...' : isEdit ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
