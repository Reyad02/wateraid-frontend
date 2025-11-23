import { Table, Tag, Space, Button, Popconfirm } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";

const RegistrationDetails = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/users");
        if (response.data.success) {
          setUsers(response.data.users);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleApprove = async (userId) => {
    try {
      await axios.patch(`http://localhost:3000/api/users/${userId}`, {
        isApproved: true,
      });
      setUsers((prev) =>
        prev.map((user) =>
          user._id === userId ? { ...user, isApproved: true } : user
        )
      );
    } catch (error) {
      console.error("Error approving user:", error);
    }
  };

  const handleDecline = async (userId) => {
    try {
      await axios.delete(`http://localhost:3000/api/users/${userId}`);
      setUsers((prev) => prev.filter((user) => user._id !== userId));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const columns = [
    { title: "First Name", dataIndex: "fName", key: "fName" },
    { title: "Last Name", dataIndex: "lName", key: "lName" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone Number", dataIndex: "phoneNumber", key: "phoneNumber" },
    { title: "Organization", dataIndex: "organization", key: "organization" },
    {
      title: "Special Requirements",
      dataIndex: "specialRequirements",
      key: "specialRequirements",
    },
    {
      title: "Approval Status",
      key: "action",
      render: (_, record) =>
        record.isApproved ? (
          <Tag
            style={{
              backgroundColor: "#B2DCF8",
              color: "#1890ff",
              fontWeight: "bold",
            }}
          >
            Approved
          </Tag>
        ) : (
          <Space>
            <Button
              type="primary"
              style={{ backgroundColor: "#90EE90A1", color: "#008000" }}
              onClick={() => handleApprove(record._id)}
            >
              Approve
            </Button>
            <Popconfirm
              title="Are you sure you want to decline this user?"
              onConfirm={() => handleDecline(record._id)}
              okText="Yes"
              cancelText="No"
            >
              <Button
                type="primary"
                style={{ backgroundColor: "#fc7474", color: "#FF0000" }}
              >
                Decline
              </Button>
            </Popconfirm>
          </Space>
        ),
    },
  ];

  return (
    <div>
      <Table
        columns={columns}
        dataSource={users.map((user) => ({ ...user, key: user._id }))}
        loading={loading}
      />
    </div>
  );
};

export default RegistrationDetails;
