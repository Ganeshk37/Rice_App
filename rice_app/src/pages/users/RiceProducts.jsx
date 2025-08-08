import React from "react";
import Slider from "react-slick";
import { Card } from "antd";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Rice items list
const riceItems = [
  { name: "Jasmine Rice", price: "₹150/kg", image: "src/assets/jasmine.jpg" },
  { name: "Basumati Rice", price: "₹150/kg", image: "src/assets/basumati.jpeg" },
  { name: "Sona Masoori", price: "₹100/kg", image: "src/assets/sona.png" },
  { name: "Parboiled Rice", price: "₹110/kg", image: "src/assets/parboiled.jpeg" },
  { name: "Kolam Rice", price: "₹90/kg", image: "src/assets/Kolam.jpeg" },
  { name: "Red Matta Rice", price: "₹95/kg", image: "src/assets/RedMatta.jpeg" },
  { name: "Ambemohar Rice", price: "₹130/kg", image: "src/assets/Ambemohar.jpeg" },
  { name: "Gobindobhog Rice", price: "₹140/kg", image: "src/assets/Gobindobhog.jpeg" },
  { name: "Jeera Samba Rice", price: "₹145/kg", image: "src/assets/Jeera Samba.jpeg" },
  { name: "Black Rice", price: "₹160/kg", image: "src/assets/Black.jpeg" },
  { name: "Brown Rice", price: "₹120/kg", image: "src/assets/Brown.jpeg" },
  { name: "Short Grain Rice", price: "₹85/kg", image: "src/assets/Short Grain.jpeg" },
  { name: "Organic Rice", price: "₹170/kg", image: "src/assets/Organic.jpeg" },
  { name: "Wild Rice", price: "₹200/kg", image: "src/assets/Wild.jpeg" },
];
// Custom next arrow
const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    style={{
      position: "absolute",
      right: "-20px",
      top: "40%",
      transform: "translateY(-50%)",
      zIndex: 2,
      width: "40px",
      height: "40px",
      color:"white",
      backgroundColor: "black",
      borderRadius: "50%",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.3s ease",
    }}

  >
    <span style={{ fontSize: "20px", fontWeight: "bold" }}>{">"}</span>
  </div>
);

// Custom previous arrow
const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    style={{
      position: "absolute",
      left: "-20px",
      top: "40%",
      transform: "translateY(-50%)",
      zIndex: 2,
      width: "40px",
      height: "40px",
      color:"white",
      backgroundColor: "black",
      borderRadius: "50%",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.3s ease",
    }}
   
  >
    <span style={{ fontSize: "20px", fontWeight: "bold" }}>{"<"}</span>
  </div>
);


const RiceProducts = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div style={{ padding: "40px", backgroundColor: "#f5f5f5", position: "relative" }}>
      <h2 className="fw-bold" style={{ textAlign: "center", marginBottom: "20px" }}>
        Rice Products
      </h2>
      <Slider {...settings}>
        {riceItems.map((item, index) => (
          <div key={index} style={{ padding: "3px" }}>
            <Card
              hoverable
              style={{
                borderRadius: 10,
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s ease",
              }}
              cover={
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                  }}
                />
              }
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
            >
              <Card.Meta title={item.name} description={item.price} />
            </Card>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default RiceProducts;
