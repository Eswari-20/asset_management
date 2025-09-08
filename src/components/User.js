import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';
import { FaSearch, FaEdit, FaTrash } from 'react-icons/fa';

const User = () => {
  const [search, setSearch] = useState('');

  const users = [
    { id: 1, name: 'Alice Smith', email: 'alice.s@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Bob Johnson', email: 'bob.j@example.com', role: 'IT Asset Manager', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie.b@example.com', role: 'End User', status: 'Pending' },
    { id: 4, name: 'Diana Prince', email: 'diana.p@example.com', role: 'Finance', status: 'Active' },
  ];

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container p-1">
         <div className="container-fluid p-1">
        <h2 className="mb-1">Users</h2>
        <p className='mt-0'>Control access to asset screens and actions.</p>
      </div>

      <div className="actions-bar">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn-add">
          <FaEdit className="me-2" /> Add New User
        </button>
      </div>

      <div className="card af-card mt-3">
        <h5 className="card-title">User List</h5>
        <table className="table table-bordered table-hover align-middle mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span className="status-badge">{user.status}</span>
                </td>
                <td className="actions">
                  <FaEdit className="icon edit" />
                  <FaTrash className="icon delete" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default User;