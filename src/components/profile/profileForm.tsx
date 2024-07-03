"use client";

import { useContext, useState } from "react";
import { AuthContext } from "@auth/provider";
import { Avatar, Button, Descriptions, Divider, List } from "antd";
import { useAddressQuery } from "@api/address/address";
import { EditOutlined, PlusCircleOutlined } from "@ant-design/icons";
import AddAddress from "@components/address/addAddress";
import { IAddress } from "@interfaces/Address";

export default function ProfileForm() {
  const { isAuthenticated, user } = useContext(AuthContext);
  const { data, isLoading } = useAddressQuery();
  const [editable, setEditable] = useState(data?.length ? true : false);
  const [selectedAddress, setSelectedAddress] = useState({} as IAddress);

  const handleNewAddress = (item: any) => {
    let list = data || [];
    const itemIndex = list.findIndex((address) => address.id === item.id);

    if (itemIndex !== -1) {
      list[itemIndex] = item;
    } else {
      list.push(item);
    }
  
    setSelectedAddress(item);
  };

  const handleEditOrCreateAddress = (value: number) => {
    const item = data?.find((f) => f.id == value);
    if (item) {
      setSelectedAddress(item);
      setEditable(true);
    } else {
      setEditable(!editable);
      setSelectedAddress({} as IAddress);
    }
  };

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
            <div
              className="ml-2 md:ml-10 text-lg md:text-2xl cursor-pointer"
              onClick={() => handleEditOrCreateAddress(item.id)}
            >
              <EditOutlined />
            </div>
          </List.Item>
        )}
      />
      <Divider />
      <Button
        type="primary"
        icon={<PlusCircleOutlined />}
        onClick={() => handleEditOrCreateAddress(0)}
        className="mb-10"
      >
        Add New Address
      </Button>

      <AddAddress
        editable={editable}
        selectedAddress={selectedAddress}
        setEditable={setEditable}
        handleNewAddress={handleNewAddress}
        isEdit
        isProfileSave
      />
    </div>
  );
}
