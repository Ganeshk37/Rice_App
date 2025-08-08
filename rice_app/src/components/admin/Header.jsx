import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Avatar, Dropdown, Menu } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  QuestionCircleFilled,
  SettingFilled,
} from "@ant-design/icons";

const Header = () => {
  const [theme, setTheme] = useState("light");

  const user = { username: "Ganesh" };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.setAttribute("data-bs-theme", newTheme);
  };

  const handleMenuClick = ({ key }) => {
    if (key === "logout") {
      console.log("Logging out...");
    } else {
      console.log(`Navigate to ${key}`);
    }
  };

  const dropdownMenu = (
    <Menu onClick={handleMenuClick}>
      <Menu.Item key="profile" icon={<UserOutlined />}>
        Profile
      </Menu.Item>
      <Menu.Item key="help" icon={<QuestionCircleFilled />}>
        Help
      </Menu.Item>
      <Menu.Item key="settings" icon={<SettingFilled />}>
        Settings
      </Menu.Item>
      <Menu.Item key="logout" icon={<LogoutOutlined />}>
        Logout
      </Menu.Item>
    </Menu>
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 shadow-sm sticky-top">
      {/* Brand */}
      <a
        className="navbar-brand fw-bold fs-4 d-flex align-items-center"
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

      {/* Toggler */}
      <button
        className="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarContent"
        aria-controls="navbarContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <i className="bi bi-list text-white fs-2"></i>
      </button>

      {/* Collapsible content */}
      <div className="collapse navbar-collapse" id="navbarContent">
        {/* Search bar */}
        <form
          className="d-flex mx-auto my-3 my-lg-0 flex-grow-1 px-2"
          style={{ maxWidth: "600px" }}
        >
          <input
            className="form-control"
            type="search"
            placeholder="Search..."
            aria-label="Search"
          />
          <button className="btn" type="submit">
            <i className="bi bi-search text-light"></i>
          </button>
        </form>

        {/* Right-side */}
        <ul className="navbar-nav ms-auto align-items-lg-center gap-3">
          <li className="nav-item text-light fw-semibold text-center text-lg-start">
            Welcome,&nbsp;
            <span className="text-warning">{user.username}</span>
          </li>

          <li className="nav-item text-center">
            <button
              className="btn btn-outline-light"
              onClick={toggleTheme}
              title="Toggle Theme"
            >
              {theme === "light" ? (
                <i className="bi bi-moon-fill text-warning"></i>
              ) : (
                <i className="bi bi-sun-fill text-warning"></i>
              )}
            </button>
          </li>

          <li className="nav-item text-center">
            <Dropdown
              overlay={dropdownMenu}
              placement="bottomRight"
              trigger={["click"]}
            >
              <Avatar
                icon={<UserOutlined />}
                style={{ backgroundColor: "green", cursor: "pointer" }}
              />
            </Dropdown>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
