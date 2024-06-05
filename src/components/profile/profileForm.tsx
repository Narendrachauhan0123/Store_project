"use client";

import { useContext } from "react";
import { AuthContext } from "@auth/provider";
import { Avatar, Button, Descriptions, Divider, List } from "antd";
import { useAddressQuery } from "@api/address/address";
import { PlusCircleOutlined, } from '@ant-design/icons';

export default function ProfileForm() {
  const { isAuthenticated, user } = useContext(AuthContext);
  const { data, isLoading } = useAddressQuery();

  return (
    <div className="mb-7 rounded-lg border px-10 pb-12 pt-7 box-shadow">
      <h2 className="mb-9 text-3xl font-semibold">Welcome {user?.name}</h2>
      <Descriptions colon={false}>
        <Descriptions.Item label="Phone">+91 {user?.phone}</Descriptions.Item>
        <Descriptions.Item label="Email">{user?.email}</Descriptions.Item>
      </Descriptions>

      <h3 className="mt-9 mb-3 text-sm">Saved Address :</h3>
      <List
        className="mb-10"
        loading={isLoading}
        itemLayout="horizontal"
        dataSource={data}
        renderItem={(item, index) => (
          <List.Item>
            <List.Item.Meta
              avatar={<Avatar src={`/images/location.png`} />}
              title={item.full_name}
              description={`${item.phone}, ${item.address}, ${item.city}, ${item.state}, India`}
            />
            <p>Pincode : {item.pincode}</p>
          </List.Item>
        )}
      />
      <Divider />
      <Button type="primary" icon={<PlusCircleOutlined />} >Add New Address</Button>
    </div>
  );
}
