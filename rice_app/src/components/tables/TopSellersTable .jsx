import React from "react";
import { Table, Progress, Typography } from "antd";
import { MailOutlined } from "@ant-design/icons";

const { Text } = Typography;

const getSatisfactionColor = (rate) => {
  if (rate >= 75) return "green";
  if (rate >= 40) return "orange";
  return "red";
};

const TopSellersTable = ({ data }) => {
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      width: 120,
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 180,
      render: (email) => (
        <a href={`mailto:${email}`} style={{ whiteSpace: "normal" }}>
          <MailOutlined style={{ marginRight: 5 }} />
          {email}
        </a>
      ),
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      width: 100,
    },
      {
      title: "volume",
      dataIndex: "volume",
      key: "volume",
      width: 100,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: 120,
      responsive: ["md"],
    },
    {
      title: "Satisfaction Rate",
      dataIndex: "satisfaction",
      key: "satisfaction",
      width: 150,
      render: (rate) => (
        <Progress
          percent={parseFloat(rate.toFixed(2))}
          size="small"
          strokeColor={getSatisfactionColor(rate)}
        />
      ),
    },
  ];

  return (
    <div
      className="top-sellers-container"
      style={{
        padding: "24px",
        paddingTop: "32px",
        maxWidth: "100%",
        overflowX: "auto",
        transition: "margin-left 0.3s ease",
      }}
    >
      <h2
        className="fw-bold mb-4"
        style={{
          background: "linear-gradient(90deg,  #ea1212ff, #ea1212ff, #e2132fb0)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontSize: "2rem",
          letterSpacing: "1px",
          textTransform: "uppercase",
          textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
          marginBottom: "1rem",
        }}
      >
        🔝 Top Sellers
      </h2>

      <Table
        
        dataSource={data}
        columns={columns}
        rowKey={(record, index) => index}
        pagination={{ pageSize: 8 }}
        bordered
        size="small"
        scroll={{ x: "max-content" }}
        style={{ minWidth: "100%" }}
      />

      {/* Responsive Styling & Table Look */}
      <style>
        {`
          @media (min-width: 993px) {
            .top-sellers-container {
              margin-left: 250px;
            }
          }

          .ant-table-bordered .ant-table-container table {
            border: 2px solid #d9d9d9;
          }

          .ant-table-bordered .ant-table-thead > tr > th,
          .ant-table-bordered .ant-table-tbody > tr > td {
            border: 2px solid #d9d9d9;
          }

          .ant-table-bordered .ant-table-thead > tr > th {
            background-color: #fafafa;
            font-weight: bold;
            font-size: 13px;
          }

          .ant-table-tbody > tr:hover > td {
            background-color: #e6f7ff !important;
          }
        `}
      </style>
    </div>
  );
};

export default TopSellersTable;
