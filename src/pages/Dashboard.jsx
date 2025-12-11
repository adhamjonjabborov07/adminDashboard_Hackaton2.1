import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, productsRes] = await Promise.all([
          fetch('http://localhost:5000/api/users'),
          fetch('http://localhost:5000/api/products')
        ]);
        const users = await usersRes.json();
        const products = await productsRes.json();
        setTotalUsers(users.length);
        setTotalProducts(products.length);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Welcome to the Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700">Total Users</h2>
          <p className="text-2xl font-bold text-blue-600">{loading ? 'Loading...' : totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700">Total Products</h2>
          <p className="text-2xl font-bold text-green-600">{loading ? 'Loading...' : totalProducts}</p>
        </div>
      </div>
    </>
  );
};

export default Dashboard;