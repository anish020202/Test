import React, { useState, useMemo } from 'react';
import Test from './Test';

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ name: '', desc: '', price: '', image: '' });
  const [error, setError] = useState('');

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Add product
  const handleAddProduct = (e) => {
    e.preventDefault();
    setError('');
    if (!formData.name.trim()) {
      setError('Product name is required');
      return;
    }
    if (!formData.desc.trim()) {
      setError('Description is required');
      return;
    }
    if (!formData.price || formData.price <= 0) {
      setError('Valid price is required');
      return;
    }
    if (!formData.image) {
      setError('Product image is required');
      return;
    }
    setProducts([...products, { ...formData, id: Date.now(), price: parseFloat(formData.price) }]);
    setFormData({ name: '', desc: '', price: '', image: '' });
  };

  // Filter products by search
  const filteredProducts = useMemo(
    () => products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.desc.toLowerCase().includes(searchTerm.toLowerCase())),
    [products, searchTerm]
  );

  // Add to cart
  const handleAddToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Increment
  const handleIncrement = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  // Decrement
  const handleDecrement = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    ).filter(item => item.quantity > 0));
  };

  // Remove from cart
  const handleRemoveFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Product Manager</h1>

      {/* Add Product Form */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', backgroundColor: '#f9f9f9' }}>
        <h2>Add Product</h2>
        {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
        <form onSubmit={handleAddProduct}>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="text"
              placeholder="Product Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ padding: '8px', width: '100%', maxWidth: '300px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="text"
              placeholder="Description *"
              value={formData.desc}
              onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
              style={{ padding: '8px', width: '100%', maxWidth: '300px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="number"
              placeholder="Price *"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              step="0.01"
              min="0"
              style={{ padding: '8px', width: '100%', maxWidth: '300px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Upload Image *</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ padding: '8px' }}
              required
            />
            {formData.image && <p style={{ color: 'green', marginTop: '5px' }}>Image uploaded ✓</p>}
          </div>
          <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
            Add Product
          </button>
        </form>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: '100%', maxWidth: '400px', padding: '10px', fontSize: '14px' }}
        />
        <p style={{ marginTop: '5px', color: '#666' }}>Results: {filteredProducts.length}</p>
      </div>

      {/* Products List and Cart */}
      <div style={{ display: 'flex', gap: '20px' }}>
        {/* Products */}
        <div style={{ flex: 2 }}>
          <h2>Products</h2>
          {filteredProducts.length === 0 ? (
            <p style={{ color: '#999' }}>No products found</p>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '15px', backgroundColor: '#fff' }}>
                <div style={{ display: 'flex', gap: '15px' }}>
                  {product.image && <img src={product.image} alt={product.name} style={{ width: '80px', height: '80px', objectFit: 'cover' }} />}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: '0 0 5px 0' }}>{product.name}</h3>
                    <p style={{ margin: '5px 0', color: '#666' }}>{product.desc}</p>
                    <p style={{ margin: '5px 0', fontWeight: 'bold', fontSize: '16px' }}>Price: ${product.price.toFixed(2)}</p>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart */}
        <div style={{ flex: 1, border: '2px solid #333', padding: '15px', height: 'fit-content', backgroundColor: '#f0f0f0' }}>
          <h2 style={{ marginTop: 0 }}>Shopping Cart</h2>
          {cart.length === 0 ? (
            <p style={{ color: '#999' }}>Cart is empty</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} style={{ borderBottom: '1px solid #ccc', paddingBottom: '12px', marginBottom: '12px' }}>
                  <h4 style={{ margin: '0 0 8px 0' }}>{item.name}</h4>
                  <p style={{ margin: '3px 0', fontSize: '14px' }}>Price: ${item.price.toFixed(2)}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <button onClick={() => handleDecrement(item.id)} style={{ padding: '4px 10px', cursor: 'pointer' }}>−</button>
                    <span style={{ minWidth: '30px', textAlign: 'center' }}>{item.quantity}</span>
                    <button onClick={() => handleIncrement(item.id)} style={{ padding: '4px 10px', cursor: 'pointer' }}>+</button>
                    <button 
                      onClick={() => handleRemoveFromCart(item.id)}
                      style={{ marginLeft: 'auto', padding: '4px 10px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px' }}
                    >
                      Remove
                    </button>
                  </div>
                  <p style={{ margin: '0', fontWeight: 'bold' }}>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              <hr style={{ margin: '15px 0' }} />
              <div style={{ backgroundColor: '#fff', padding: '10px', borderRadius: '4px' }}>
                <h3 style={{ margin: '0 0 8px 0' }}>Total: ${total.toFixed(2)}</h3>
                <p style={{ margin: 0 }}>Quantity: {totalQuantity}</p>
                <button 
                  onClick={() => {
                    alert(`Order placed! Total: $${total.toFixed(2)}\nItems: ${totalQuantity}\n\nThank you for your purchase!`);
                    setCart([]);
                  }}
                  style={{ marginTop: '15px', width: '100%', padding: '12px', cursor: 'pointer', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px', fontWeight: 'bold', fontSize: '16px' }}
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
    <Test/>
    </>
  );
};

export default App;
