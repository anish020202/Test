import { useState } from "react"


const Test = () => {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])
    const [search, setSearch] = useState('')
    const [formData, setFormData] = useState({ name: '', desc: '', price: '', image: '' })
    const [error, setError] = useState('')


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result })
            }
            reader.readAsDataURL(file);
        }
    }


    const handleAddProduct = (e) => {
        e.preventDefault()
        setError('')
        if (!formData.name.trim()) {
            setError('Product name is required')
            return
        }
        if (!formData.desc.trim()) {
            setError('Description is required')
            return
        }
        if (!formData.price || formData.price <= 0) {
            setError('Valid price is required')
            return
        }
        if (!formData.image) {
            setError('Product image is required')
            return
        }
        setProducts([...products, { ...formData, id: Date.now() }])
        setFormData({ name: '', desc: '', price: '', image: '' })

    }

    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()))
   
    const addToCart = (product) => {
        const exists = cart.find(item => item.id === product.id)
        if (exists) {
            setCart(cart.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ))
        } else {
            setCart([...cart, { ...product, quantity: 1 }])
        }
    }
   
   return <div>
        Add Product
        <form onSubmit={handleAddProduct}>
            <div>
                <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div>
                <input type="text" placeholder="Description" value={formData.desc} onChange={(e) => setFormData({ ...formData, desc: e.target.value })} />
            </div>
            <div>
                <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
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
            <button type="submit">Add Product</button>
            {error && <div style={{ color: 'red' }}>{error}</div>}
        </form>
        <div>
            <input type="text" placeholder="Search Products" value={search} onChange={(e) => setSearch(e.target.value)} />
            <h2>Products</h2>
            <div>
                {filteredProducts.map(product => (
                    <div key={product.id} style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
                        <h3>{product.name}</h3>
                        <p>{product.desc}</p>
                        <p>Price: ${product.price}</p>
                        {product.image && <img src={product.image} alt={product.name} style={{ maxWidth: '200px' }} />}
                        <button onClick={() => addToCart(product)}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>

        <div>
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? <p>Cart is empty</p> : cart.map(item => (
                <div key={item.id} style={{ border: '1px solid blue', margin: '10px', padding: '10px' }}>
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ${item.price}</p>
                   < button onClick={() => setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))}>+</button>
                    <button onClick={() => {
                        if (item.quantity > 1) {
                            setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i))
                        }
                    }}>-</button>
                    <button onClick={() => setCart(cart.filter(i => i.id !== item.id))}>Remove from Cart</button>
                </div>
            ))}
        </div>
    </div>
}

export default Test;