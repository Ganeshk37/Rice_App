// src/components/Sidebar.jsx

import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 992);
  const [isOpen, setIsOpen] = useState(window.innerWidth > 992);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth > 992;
      setIsDesktop(desktop);
      setIsOpen(desktop);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const linkStyle = ({ isActive }) =>
    `nav-link fw-bold px-3 py-2 mb-2 w-100 text-start ${
      isActive ? "active bg-danger text-white" : "text-white"
    }`;

  return (
    <>
      {/* Hamburger for mobile */}
      {!isDesktop && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="btn btn-dark position-fixed shadow-sm"
          style={{
            top: "65px",
            left: "10px",
            zIndex: 1050,
            borderRadius: "8px",
          }}
        >
          <i className="bi bi-list" style={{ fontSize: "1.5rem" }}></i>
        </button>
      )}

      {(isDesktop || isOpen) && (
        <div
          className="d-flex flex-column flex-shrink-0 p-3 bg-dark"
          style={{
            width: "250px",
            height: "100vh",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1040,
          }}
        >
          {/* Brand */}
          {isDesktop && (
            <a
              className="navbar-brand fw-bold fs-4 d-flex align-items-center mb-4"
              href="#"
            >
              <img
                src="src/assets/Ricelogo.png"
                alt="logo"
                height="30"
                className="me-2"
              />
              <span className="text-light">Rice</span>
              <span className="text-warning">World</span>
            </a>
          )}

          <ul className="nav nav-pills flex-column mb-auto w-100">
            <li className="nav-item w-100">
              <NavLink
                to="/"
                className={linkStyle}
                onClick={() => !isDesktop && setIsOpen(false)}
              >
                <i className="bi bi-house-door-fill me-2"></i> Home
              </NavLink>
            </li>
            <li className="nav-item w-100">
              <NavLink
                to="/products"
                className={linkStyle}
                onClick={() => !isDesktop && setIsOpen(false)}
              >
                <i className="bi bi-archive-fill me-2"></i> Products
              </NavLink>
            </li>
            <li className="nav-item w-100">
              <NavLink
                to="/orders"
                className={linkStyle}
                onClick={() => !isDesktop && setIsOpen(false)}
              >
                <i className="bi bi-bag-fill me-2"></i> Orders
              </NavLink>
            </li>
            <li className="nav-item w-100">
              <NavLink
                to="/users"
                className={linkStyle}
                onClick={() => !isDesktop && setIsOpen(false)}
              >
                <i className="bi bi-people-fill me-2"></i> Users
              </NavLink>
            </li>
            <li className="nav-item w-100">
              <NavLink
                to="/billings"
                className={linkStyle}
                onClick={() => !isDesktop && setIsOpen(false)}
              >
                <i className="bi bi-border-width me-2"></i> Billings
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Sidebar;
