import React from 'react';
import Footer from '../../components/common/Footer';

const Contact = () => {
  return (
    <>
      {/* Contact Us Header Section */}
      <div className="text-center py-5 position-relative bg-light contact-section" style={{ minHeight: '70vh' }}>
        <div
          className="mx-auto contact-us px-4 py-2 shadow-lg rounded-4 bg-white d-inline-block"
          style={{
            transform: 'translateY(30%)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
            minWidth: '350px',
            borderRadius: '20px',
          }}
        >
          <h3 className="fw-bold m-0">
            <span style={{ color: '#38a169' }}>Contact</span>{' '}
            <span style={{ color: '#2b6cb0' }}>Us</span>
          </h3>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="container my-5">
        <div className="card shadow-lg p-5" style={{ borderRadius: '20px', backgroundColor: '#fefcf7' }}>
          <h2 className="text-center mb-4" style={{ color: '#6b4e16' }}>Place Your Order</h2>

          <form>
            <div className="row g-4">
              {/* User Details */}
              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" required />
              </div>

              <div className="col-md-6">
                <label className="form-label">Phone Number</label>
                <input type="tel" className="form-control" placeholder="Enter your phone number" required />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" placeholder="Enter your email" required />
              </div>

              <div className="col-md-6">
                <label className="form-label">City / Location</label>
                <input type="text" className="form-control" placeholder="Enter your location" required />
              </div>

              {/* Order Type */}
              <div className="col-md-6">
                <label className="form-label">Order Type</label>
                <select className="form-select" required>
                  <option value="">Select</option>
                  <option value="Retail">Retail</option>
                  <option value="Wholesale">Wholesale</option>
                </select>
              </div>

              {/* Preferred Rice Type */}
              <div className="col-md-6">
                <label className="form-label">Preferred Rice Type</label>
                <select className="form-select" required>
                  <option value="">Select</option>
                  <option value="Basmati">Basmati</option>
                  <option value="Sona Masoori">Sona Masoori</option>
                  <option value="Brown Rice">Brown Rice</option>
                  <option value="Raw Rice">Raw Rice</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Quantity */}
              <div className="col-md-6">
                <label className="form-label">Quantity (in Kgs)</label>
                <input type="number" className="form-control" placeholder="e.g., 50" required />
              </div>

              {/* Additional Notes */}
              <div className="col-12">
                <label className="form-label">Descrption</label>
                <textarea className="form-control" rows="4" ></textarea>
              </div>

              {/* Submit Button */}
              <div className="col-12 text-center mt-3">
                <button type="submit" className="btn btn-success px-5" >
                  Submit Order
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* find us section */}
  <div className="card container mb-5 shadow-lg p-4 mt-4" style={{ borderRadius: "20px" }}>
    <div className="card-body">
      <h4 className="card-title mb-4 text-center" style={{ color: "#4b5320" }}>Our Location & Contact</h4>
      <div className="row g-4 align-items-center">

        {/* Map */}
        <div className="col-md-6">
          <div style={{ borderRadius: "15px", overflow: "hidden" }}>
            <iframe
              title="location-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3814.6954621070347!2d80.6185027759723!3d16.50617472745053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fab362f9eb15%3A0x56fc510a59a3db5!2sVijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1721818901836!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Contact Details */}
        <div className="col-md-6">
          <div className='mx-3'>
            <p><strong>Address:</strong><br />Ganesh Rice Mills,<br />123 Bustand Road, Vijayawada, Andhrapradesh - 613001</p>
            <p><strong>Phone:</strong> +91 7569009239</p>
            <p><strong>Email:</strong> ganesh@gmail.com</p>
            <p><strong>Working Hours:</strong><br />Mon - Sat: 9:00 AM – 6:00 PM</p>
          </div>
        </div>

      </div>
    </div>
  </div>
  <Footer/>
    </>
  );
};

export default Contact;
