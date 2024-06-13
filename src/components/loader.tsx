import React from "react";
import { Flex, Spin } from "antd";

const Loader = () => {
  return (
    <Flex align="center" gap="middle" style={{ justifyContent:"center", margin:"40px 0px"}}>
      <Spin size="large" />
    </Flex>
  );
};

export default Loader;
