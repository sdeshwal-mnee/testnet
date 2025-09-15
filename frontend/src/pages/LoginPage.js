import React from 'react';
import './Page.css';

function LoginPage() {
  return (
    <div className="page-container center-form">
      <div className="card">
        <h2>Access Portal</h2>
        <form>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>
          <button type="submit" className="button">Login</button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
