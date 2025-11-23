import { Layout, Menu, theme } from "antd";
import AdminNavbar from "../components/AdminNavbar";
import {
  DashboardOutlined,
  TeamOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { Link, Outlet } from "react-router";

const { Header, Content, Footer, Sider } = Layout;

const sideMenuItems = [
  {
    key: "dashboard",
    icon: <DashboardOutlined />,
    label: <Link to="/admin/dashboard">Dashboard</Link>,
  },
  {
    key: "participants",
    icon: <TeamOutlined />,
    label: <Link to="/admin/">Participants</Link>,
  },
  {
    key: "settings",
    icon: <SettingOutlined />,
    label: <Link to="/admin/settings">Settings</Link>,
  },
];

const AdminLayout = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (

    <div className="min-h-screen bg-secondary flex flex-col">
      <AdminNavbar />

      <div className="flex-1 flex">
        <Layout
          style={{
            backgroundColor: "#d9d9d9",
            borderRadius: borderRadiusLG,
            width: "100%",
          }}
        >
          <Sider style={{ background: colorBgContainer }} width={200}>
            <Menu
              mode="inline"
              defaultSelectedKeys={["participants"]}
              style={{ height: "100%" }}
              items={sideMenuItems}
            />
          </Sider>

          <Content style={{ padding: "24px", minHeight: "100%" }}>
            <div className="bg-secondary min-h-full">
              <Outlet />
            </div>
          </Content>
        </Layout>
      </div>
    </div>
  );
};

export default AdminLayout;
