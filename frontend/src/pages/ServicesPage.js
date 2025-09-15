import React from 'react';
import { Link } from 'react-router-dom';
import './Page.css';
import './ServicesPage.css';

function ServicesPage() {
  return (
    <div className="page-container">
      <h1>Our Services</h1>
      <p>Umbrella provides critical services to ensure the safety and well-being of the population.</p>
      
      <div className="services-grid">
        <div className="service-card card">
          <h3>Vaccine Services</h3>
          <p>Book your annual T-Vaccine shot to stay immune and healthy.</p>
          <Link to="/services/vaccine" className="button">Book Now</Link>
        </div>
        <div className="service-card card">
          <h3>Travel Services</h3>
          <p>Secure passage to fortified zones and approved territories.</p>
          <Link to="/services/travel" className="button">Explore</Link>
        </div>
        <div className="service-card card">
          <h3>Medical Records</h3>
          <p>Securely upload and view your medical information.</p>
          <Link to="/services/medical" className="button">Manage</Link>
        </div>
        <div className="service-card card">
          <h3>Support Portal</h3>
          <p>Submit a support ticket for any inquiries.</p>
          <Link to="/support" className="button">Get Help</Link>
        </div>
      </div>
    </div>
  );
}

export default ServicesPage;
