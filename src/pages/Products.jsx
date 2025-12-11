import React, { useState, useEffect } from 'react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', price: '', image: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsEdit(false);
    setFormData({ title: '', description: '', price: '', image: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setIsEdit(true);
    setCurrentProduct(product);
    setFormData({ title: product.title, description: product.description, price: product.price, image: product.image });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
        setProducts(products.filter(p => p._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        const res = await fetch(`http://localhost:5000/api/products/${currentProduct._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const updatedProduct = await res.json();
        setProducts(products.map(p => p._id === currentProduct._id ? updatedProduct : p));
      } else {
        const res = await fetch('http://localhost:5000/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const newProduct = await res.json();
        setProducts([...products, newProduct]);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Products Management</h1>
      <button onClick={handleAdd} className="mb-4 bg-blue-500 text-white px-4 py-2 rounded">Add Product</button>
      {loading ? <p>Loading...</p> : (
        <table className="w-full bg-white shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4">Image</th>
              <th className="p-4">Title</th>
              <th className="p-4">Description</th>
              <th className="p-4">Price</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id} className="border-b">
                <td className="p-4"><img src={product.image} alt={product.title} className="w-16 h-16 object-cover" /></td>
                <td className="p-4">{product.title}</td>
                <td className="p-4">{product.description}</td>
                <td className="p-4">${product.price}</td>
                <td className="p-4">
                  <button onClick={() => handleEdit(product)} className="mr-2 bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(product._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-md w-96">
            <h2 className="text-xl mb-4">{isEdit ? 'Edit Product' : 'Add Product'}</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="w-full mb-2 p-2 border" required />
              <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="w-full mb-2 p-2 border" rows="3" required />
              <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Price" className="w-full mb-2 p-2 border" required />
              <input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="Image URL" className="w-full mb-4 p-2 border" required />
              <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mr-2">{isEdit ? 'Update' : 'Add'}</button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Products;