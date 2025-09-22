import { useAuth } from "../state/AuthContent";
import { Layout, Button, Space, Typography, Avatar, Dropdown } from "antd";
import { LogoutOutlined, PlusOutlined, BulbOutlined, BulbFilled } from "@ant-design/icons";
import { useState, useEffect } from "react";

const { Header } = Layout;
const { Text } = Typography;

export default function Topbar() {
  const { session, logout } = useAuth();

  // Theme toggle state
  const [theme, setTheme] = useState<"light" | "dark">(
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const menuItems = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: <span onClick={logout}>Logout</span>,
    },
  ];

  return (
    <Header
      style={{
        background: "var(--surface)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 1rem",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Left side: App name */}
      <Text strong style={{ fontSize: "1.2rem" }}>
        Offline Notes
      </Text>

      {/* Middle: (optional search bar later) */}

      {/* Right side: actions */}
      <Space>
        
        {session.status === "authed" && (
          <Dropdown menu={{ items: menuItems }} placement="bottomRight">
            <Avatar style={{ backgroundColor: "#1677ff" }}>
              {session.email?.charAt(0).toUpperCase()}
            </Avatar>
          </Dropdown>
        ) }
      </Space>
    </Header>
  );
}
