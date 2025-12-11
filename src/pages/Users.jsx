import React, { useState, useEffect } from 'react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', age: '', role: 'user' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/users');
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setIsEdit(false);
    setFormData({ name: '', email: '', age: '', role: 'user' });
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setIsEdit(true);
    setCurrentUser(user);
    setFormData({ name: user.name, email: user.email, age: user.age, role: user.role });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await fetch(`http://localhost:5000/api/users/${id}`, { method: 'DELETE' });
        setUsers(users.filter(u => u._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        const res = await fetch(`http://localhost:5000/api/users/${currentUser._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const updatedUser = await res.json();
        setUsers(users.map(u => u._id === currentUser._id ? updatedUser : u));
      } else {
        const res = await fetch('http://localhost:5000/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const newUser = await res.json();
        setUsers([...users, newUser]);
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
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Users Management</h1>
      <button onClick={handleAdd} className="mb-4 bg-blue-500 text-white px-4 py-2 rounded">Add User</button>
      {loading ? <p>Loading...</p> : (
        <table className="w-full bg-white shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Age</th>
              <th className="p-4">Role</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id} className="border-b">
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.age}</td>
                <td className="p-4">{user.role}</td>
                <td className="p-4">
                  <button onClick={() => handleEdit(user)} className="mr-2 bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(user._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-md w-96">
            <h2 className="text-xl mb-4">{isEdit ? 'Edit User' : 'Add User'}</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full mb-2 p-2 border" required />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full mb-2 p-2 border" required />
              <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Age" className="w-full mb-2 p-2 border" required />
              <select name="role" value={formData.role} onChange={handleChange} className="w-full mb-4 p-2 border">
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mr-2">{isEdit ? 'Update' : 'Add'}</button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Users;