import React, { useState } from "react";
import { Avatar, Dropdown, Menu, Space } from "antd";
import { UserOutlined, LogoutOutlined, SettingOutlined } from "@ant-design/icons";

const UserAvatarDropdown = () => {
  const [visible, setVisible] = useState(false);

  const handleVisibleChange = (flag) => {
    setVisible(flag);
  };

  const menu = (
    <Menu
      items={[
          {
          key: "1",
          icon: <SettingOutlined />,
          label: "  Profile",
        },
          {
          key: "1",
          icon: <SettingOutlined />,
          label: "Orders",
        },
        {
          key: "1",
          icon: <SettingOutlined />,
          label: "Settings",
        },
        {
          key: "2",
          icon: <LogoutOutlined />,
          label: "Logout",
        },
      ]}
    />
  );

  return (
    <div style={{ padding: 20 }}>
      <Dropdown
        overlay={menu}
        trigger={["hover"]}
        onVisibleChange={handleVisibleChange}
        visible={visible}
        placement="bottomRight"
      >
        <Space style={{ cursor: "pointer" }}>
          <Avatar
            style={{
              backgroundColor: "#1890ff",
              verticalAlign: "middle",
            }}
            icon={<UserOutlined />}
            size="large"
          />
        </Space>
      </Dropdown>
    </div>
  );
};

export default UserAvatarDropdown;