"use client";

import { useContext, useState } from "react";
import { AuthContext } from "@auth/provider";
import {
  Avatar,
  Button,
  Descriptions,
  Divider,
  List,
  Modal,
  message,
} from "antd";
import { useAddressQuery } from "@api/address/address";
import {
  DeleteOutlined,
  EditOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import AddAddress from "@components/address/addAddress";
import { IAddress } from "@interfaces/Address";
import http from "@api/http";
import { API_ENDPOINTS } from "@api/api-endpoints";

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
  };

  const handleEditOrCreateAddress = (value: number) => {
    const item = data?.find((f) => f.id === value);
    if (item) {
      setEditable(!editable);
      setSelectedAddress(editable ? ({} as IAddress) : item);
    } else {
      setSelectedAddress({} as IAddress)
      setEditable(!editable);
    }
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: "Are you sure you want to delete this address?",
      onOk: async () => {
        const { data } = await http.delete(API_ENDPOINTS.ADDRESS + "/" + id);
        window.location.reload();
        message.success("Item deleted successfully");
      },
      onCancel: () => {},
    });
  };

  return (
    <div className="mb-7 rounded-lg border px-10 pb-12 pt-7 box-shadow">
      <h2 className="mb-9 text-3xl font-semibold">Welcome {user?.name}</h2>
      <Descriptions colon={false}>
        <Descriptions.Item label="Phone">+91 {user?.phone}</Descriptions.Item>
        <Descriptions.Item label="Email">{user?.email}</Descriptions.Item>
      </Descriptions>

      {/* <div className="flex items-center">
        <p className="text-base text-[#8C8C90] ">
          Want to edit your email address?
        </p>
        <Button type="primary" className="ml-3">
          Edit Now
        </Button>
      </div> */}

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
              description={
                <div>
                  <div>{`${item.phone}, ${item.email ? item.email : ""}`}</div>
                  <div>{`${item.address}, ${
                    item.landmark ? item.landmark : ""
                  }, ${item.city}, ${item.state}, India`}</div>
                </div>
              }
            />
            <div className="flex items-center">
              <p>Pincode : {item.pincode}</p>
              <div
                className="ml-2 md:ml-10 text-lg md:text-2xl cursor-pointer"
                onClick={() => handleEditOrCreateAddress(item.id)}
              >
                <EditOutlined />
              </div>
              <div
                className="ml-2 md:ml-4 text-lg md:text-2xl cursor-pointer"
                onClick={() => handleDelete(item.id)}
              >
                <DeleteOutlined />
              </div>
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
