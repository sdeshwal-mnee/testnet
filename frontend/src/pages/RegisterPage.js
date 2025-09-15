import React from 'react';
import './Page.css';

function RegisterPage() {
  return (
    <div className="page-container center-form">
      <div className="card">
        <h2>Enrollment</h2>
        <form>
          <div className="form-group">
            <label htmlFor="new-username">Username</label>
            <input type="text" id="new-username" name="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="new-email">Email</label>
            <input type="email" id="new-email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="new-password">Password</label>
            <input type="password" id="new-password" name="password" required />
          </div>
          <button type="submit" className="button">Register</button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
