import React from "react";
import { Card, Badge, Row, Col } from "antd";

// Sample Top 8 Brand Rice Products
const topBrands = [
  { name: "India Gate Basmati", price: "₹185/kg", image: "src/assets/indiangate.jpeg", topBrand: true },
  { name: "Daawat Basmati", price: "₹175/kg", image: "src/assets/dawaat.jpeg", topBrand: true },
  { name: "Fortune Sona Masoori", price: "₹125/kg", image: "src/assets/Fortune Sona Masoori.jpeg", topBrand: true },
  { name: "Jasmine Rice", price: "₹150/kg", image: "src/assets/jasmine.jpg", topBrand: true },
  { name: "Kolam Rice", price: "₹90/kg", image: "src/assets/Kolam.jpeg", topBrand: true },
  { name: "Organic Rice", price: "₹170/kg", image: "src/assets/Organic.jpeg", topBrand: true },
  { name: "Wild Rice", price: "₹200/kg", image: "src/assets/Wild.jpeg", topBrand: true },
  { name: "Jeera Samba Rice", price: "₹145/kg", image: "src/assets/Jeera Samba.jpeg", topBrand: true },
];

const TopBrandGrid = () => {
  return (
    <div style={{ padding: "80px", backgroundColor: "#f5f5f5" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px", fontWeight: "bold" }}>
        Top Brand Rice Products
      </h2>
      <Row gutter={[16, 24]}>
        {topBrands.map((item, index) => (
          <Col key={index} xs={24} sm={12} md={12} lg={6}>
            <Badge.Ribbon text="Top Brand" color="red">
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
                      objectFit: "",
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
            </Badge.Ribbon>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default TopBrandGrid;
