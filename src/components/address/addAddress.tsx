"use client";

import React, { useContext, useEffect, useState } from "react";
import { Form, Input, Select, Col, Row, Button, message, Space } from "antd";
import { API_ENDPOINTS } from "@api/api-endpoints";
import http from "@api/http";
import PIN_CODES from "@public/api/pincodes.json";
import { AuthContext } from "@auth/provider";

const AddAddress = ({
  selectedAddress,
  setEditable,
  editable,
  handleNewAddress = null,
  isEdit,
  isProfileSave,
}: any) => {
  
  const { user } = useContext(AuthContext);
  const [selectedState, setSelectedState] = useState(
    selectedAddress?.state || ""
  );
  const [selectedCity, setSelectCity] = useState(selectedAddress?.city || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      setSelectedState(selectedAddress?.state || "");
      setSelectCity(selectedAddress?.city || "");
    } else {
      setSelectedState("");
      setSelectCity("");
    }
  }, [selectedAddress, isEdit]);

  const onFinish = async (values: any) => {
    setSelectedState("")
    setSelectCity("")
    setIsSubmitting(true);
    try {
      if (selectedAddress && selectedAddress.id) {
        const { data } = await http.post(
          API_ENDPOINTS.ADDRESS + "/" + selectedAddress.id,
          values
        );
        handleNewAddress(data?.address);
      } else {
        const { data } = await http.post(API_ENDPOINTS.ADDRESS, values);
        handleNewAddress(data?.address);
      }
      setEditable(false);
      message.success("Address Successful Saved");
      setIsSubmitting(false);
    } catch (error) {
      console.log(error);
      setIsSubmitting(false);
    }
  };

  const handlePinCodeChange = (value: number) => {
    if (value.toString().length === 6 && PIN_CODES) {
      if (!PIN_CODES) return;
      const pincode_states = PIN_CODES?.filter((f) => f.pincode == value);
      if (pincode_states) {
        setSelectCity(pincode_states[0]?.districtName);
        setSelectedState(pincode_states[0]?.stateName);
      }
    }
  };

  return (
    <>
      {editable && (
        <Form
          name="complex-form"
          onFinish={onFinish}
          layout="vertical"
          className="my-5"
          size="large"
          initialValues={{
            full_name: selectedAddress?.full_name || user?.name,
            phone: selectedAddress?.phone || user?.phone,
            email:selectedAddress.email || user?.email,
            address: selectedAddress?.address,
            landmark:selectedAddress?.landmark,
            pincode: selectedAddress?.pincode,
            city: selectedCity,
            state: selectedState,
            country: "in",
          }}
        >
          <Row gutter={16}>
            <Col span={24} md={12}>
              <Form.Item
                label="Contact Name"
                name="full_name"
                initialValue={selectedAddress?.full_name}
                rules={[
                  { required: true, message: "Contact Name is required" },
                  {
                    pattern: /^[A-Za-z\s]+$/,
                    message:
                      "Contact Name must contain only alphabets and spaces!",
                  },
                ]}
              >
                <Input placeholder="Please enter contact name" />
              </Form.Item>
            </Col>
            <Col span={24} md={12}>
              <Form.Item
                label="Contact Mobile Number"
                name="phone"
                initialValue={selectedAddress?.phone}
                rules={[
                  {
                    required: true,
                    message: "Please enter your mobile number!",
                  },
                  {
                    len: 10,
                    message: "Mobile number must be exactly 10 digits!",
                  },
                  {
                    pattern: /^[0-9]+$/,
                    message: "Mobile number must contain only numbers!",
                  },
                ]}
              >
                <Input showCount addonBefore="+91" maxLength={10} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Email"
            name="email"
            initialValue={selectedAddress?.email}
            rules={[
              { required: true, message: "Email Address is Requires" },
              {
                type: "email",
                message: "Please enter a valid email address",
              },
            ]}
          >
            <Input placeholder="Please enter email id" />
          </Form.Item>

          <Form.Item
            label="Address"
            name="address"
            initialValue={selectedAddress?.address}
            rules={[
              { required: true, message: "Address detail is required" },
              {
                pattern: /^[A-Za-z0-9\s'-]+$/,
                message:
                  "Please enter a valid address (letters, hyphens, and spaces only)",
              },
              { max: 190, message: "Address cannot be longer than 200 characters" },
              () => ({
                validator(_, value) {
                  if (/\s{2,}/.test(value)) {
                    return Promise.reject(new Error('No consecutive spaces allowed'));
                  }
                  if (value && value.startsWith(' ')) {
                    return Promise.reject(new Error('Address cannot start with a space'));
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input.TextArea />
          </Form.Item>

          <Form.Item
            label="Landmark"
            name="landmark"
            initialValue={selectedAddress?.landmark}
            rules={[
              { required: true, message: "Landmark is required" },
              {
                pattern: /^[A-Za-z0-9\s]+$/,
                message: "Please enter a valid landmark",
              },
              () => ({
                validator(_, value) {
                  if (value.startsWith(' ')) {
                    return Promise.reject(new Error("Landmark cannot start with a space"));
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input placeholder="Please enter a landmark" />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={24} md={12}>
              <Form.Item
                label="Pin Code"
                name={"pincode"}
                initialValue={selectedAddress.pin_code}
                rules={[
                  { required: true, message: "Pincode is required" },
                  {
                    min: 6,
                    max: 6,
                    message: "Enter Valid Pincode, Pincode must be 6 digit",
                  },
                ]}
              >
                <Input
                  type="number"
                  maxLength={6}
                  onChange={(e) => handlePinCodeChange(+e.target.value)}
                />
              </Form.Item>
            </Col>

            <Col span={24} md={12}>
              <Form.Item
                label="Select City"
                name={"city"}
                initialValue={selectedCity}
                rules={[{ required: true, message: "Please select a city" }]}
              >
                <Select
                  showSearch
                  placeholder="Select a city/district"
                  defaultValue={selectedCity}
                >
                  <Select.Option value={selectedCity}>
                    {selectedCity}
                  </Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24} md={12}>
              <Form.Item
                label="Select State"
                name="state"
                initialValue={selectedState}
                rules={[{ required: true, message: "Please select a state" }]}
              >
                <Select
                  showSearch
                  placeholder="Select a state"
                  defaultValue={selectedState}
                >
                  <Select.Option value={selectedState}>
                    {selectedState}
                  </Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24} md={12}>
              <Form.Item
                label="Select Country"
                name={"country"}
                initialValue={"in"}
              >
                <Select disabled>
                  <Select.Option value="in">India</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Space direction="horizontal">
              {/* {selectedAddress && <Button
              onClick={() => setEditable(false)}
              size="large" htmlType="button" loading={isSubmitting}>
              Cancel
            </Button>} */}
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                loading={isSubmitting}
                style={{ marginTop: "10px" }}
              >
                {isEdit ? "Save Address" : "Save & Proceed To Checkout"}
              </Button>
            </Space>
          </Row>
        </Form>
      )}
    </>
  );
};

export default AddAddress;
