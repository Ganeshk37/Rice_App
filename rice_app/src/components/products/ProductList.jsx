import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import "bootstrap-icons/font/bootstrap-icons.css";

const ProductList = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 992);

  useEffect(() => {
    const handleResize = () => setIsLargeScreen(window.innerWidth >= 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const products = [
    { id: 1, title: "Todays Sales", price: "$1200", Percent: "90%", icon: "bi-currency-dollar" },
    { id: 2, title: "Todays Users", price: 920, Percent: "60%", icon: "bi-people-fill" },
    { id: 3, title: "New Vendors", price: 500, Percent: "25%", icon: "bi-shop" },
    { id: 4, title: "New Orders", price: 845, Percent: "43%", icon: "bi-bag-check-fill" }
  ];

  return (
    <div 
      className="container-fluid py-4"
      style={{
        paddingLeft: isLargeScreen ? "270px" : "15px",
        paddingRight: "15px",
        overflowX: "hidden"
      }}
    >
      {/* Gradient Heading */}
      <div className="d-flex align-items-center mb-4 flex-wrap">
        <span style={{ fontSize: "2rem", marginRight: "10px" }}>📊</span>
        <h2 
          className="fw-bold mb-0"
          style={{
            background: "linear-gradient(90deg,  #ea1212ff, #ea1212ff, #e2132fb0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "2rem",
            letterSpacing: "1px",
            textTransform: "uppercase",
            textShadow: "1px 1px 3px rgba(0,0,0,0.2)"
          }}
        >
          RiceWorld Overview
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="row justify-content-center g-4">
        {products.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard
              title={product.title}
              description={product.description}
              price={product.price}
              Percent={product.Percent}
              icon={product.icon}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
