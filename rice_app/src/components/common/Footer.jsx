import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // ✅ Use Link instead of Navigate or <a>
import './Footer.css';

const Footer = () => {
  return (
    <footer className="rice-footer pb-3 pt-5 border-top text-dark">
      <div className="container">
        <div className="row text-center text-md-start">

          {/* Logo + Description + Social Icons */}
          <div className="col-md-4 mb-4">
            <img src="src/assets/Ricelogo.png" alt="Rice Logo" className="mb-3" style={{ height: '60px' }} />
            <p className="fs-6 lh-sm text-light">
              <strong>Rice World</strong> brings you the finest quality rice directly <br />
              from sustainable farms to your kitchen. 🌾
            </p>
            <div className="social-icons d-flex gap-3 mt-3 justify-content-center justify-content-md-start">
              <Link to="/"><FaFacebookF /></Link>
              <Link to="/"><FaInstagram /></Link>
              <Link to="/"><FaTwitter /></Link>
              <Link to="/"><FaYoutube /></Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-bold text-warning">Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-decoration-none text-light">Home</Link></li>
              <li><Link to="/about" className="text-decoration-none text-light">About</Link></li>
              <li><Link to="/shop" className="text-decoration-none text-light">Shop</Link></li>
              <li><Link to="/contact" className="text-decoration-none text-light">Contact</Link></li>
              <li><Link to="/blog" className="text-decoration-none text-light">Blog</Link></li>
            </ul>
          </div>

          {/* Policy */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-warning">Legal</h5>
            <ul className="list-unstyled">
              <li><Link to="/terms" className="text-decoration-none text-light">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-decoration-none text-light">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Directions */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-warning">Address</h5>
            <p className="mb-1 text-light">Vijayawada</p>
            <p className="mb-1 text-light">123 Bustand Road, Vijayawada, Andhra Pradesh - 613001</p>
            <p className="mb-0 text-light">📞 7569009239</p>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center border-top pt-3 mt-3">
          <p className="mb-2 mb-md-0 fs-6 text-muted mx-auto">
            <span className='text-light'>© 2025 </span><span className="fw-bold text-warning">Rice World</span><span className='text-light'>. All rights reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
