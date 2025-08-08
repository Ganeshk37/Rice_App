import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const ProductCard = ({ title, price, description, Percent, icon }) => {
  return (
    <div
      className="card border-0 h-100 text-white"
      style={{
        borderRadius: "16px",
        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
      }}
    >
      <div className="card-body p-2">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h6 className="mb-0">{title}</h6>
          <div
            className="d-flex align-items-center justify-content-center rounded-circle"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              width: "40px",
              height: "40px"
            }}
          >
            <i className={`bi ${icon} fs-5`}></i>
          </div>
        </div>
        <h3 className="fw-bold">{price}</h3>
        {Percent && <p className="mb-0 text-warning" style={{ opacity: 0.85 }}>{Percent} this month</p>}
        {description && (
          <p className="small mt-2" style={{ opacity: 0.75 }}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
