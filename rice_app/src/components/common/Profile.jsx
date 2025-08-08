import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Profile = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    role: '',
    avatar: '', // Initially empty
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUser(prev => ({ ...prev, avatar: imageUrl }));
    }
  };

  return (
    <div className="container vh-100 p-3 bg-light ">
      <div className="row h-100 shadow rounded bg-white ">
        {/* Left Sidebar */}
        <div className="col-md-4 border-end p-3 d-flex flex-column shadow align-items-center">
          <img
            src={user.avatar || 'src/assets/avatar.png'}
            alt="User Avatar"
            className="rounded-circle mb-3 border border-3"
            style={{ width: '120px', height: '120px', objectFit: 'cover' }}
            
          />
          <h4>Ganesh K</h4>
          <ul className="list-unstyled w-100">
      
            <li className="mb-3">
              <button className="btn btn-outline-secondary w-100">Settings</button>
            </li>
            <li>
              <button className="btn btn-danger w-100">Logout</button>
            </li>
          </ul>
        </div>

        {/* Right Content */}
        <div className="col-md-8 p-4">
          <h4 className="mb-4 fw-bold text-danger">User Information</h4>

          <form>
            <div className="mb-3">
              <label className="form-label fw-bold">Full Name:</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={user.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Email:</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={user.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Mobile Number:</label>
              <input
                type="text"
                name="mobile"
                className="form-control"
                value={user.mobile}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Password:</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={user.password}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Role:</label>
              <input
                type="text"
                name="role"
                className="form-control"
                value={user.role}
                onChange={handleChange}
              />
            </div>
          </form>

          <hr className="my-4" />
        <button className='btn btn-mg bg-danger text-light'>More Settings</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
