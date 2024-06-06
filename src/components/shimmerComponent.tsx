import { Card, Col, Row, Skeleton, Space } from "antd";
import React from "react";

const ShimmerComponent = ({ type }: any) => {
  if (type === "banner") {
    return (
      <Row gutter={[20, 20]}>
        <Col xs={24} sm={24} md={24} lg={24} xl={24}>
          <Space style={{ width: "100%" }} direction="vertical">
            <Skeleton.Image className="!w-full !h-[30rem] " />
          </Space>
        </Col>
      </Row>
    );
  }

  if (type === "card") {
    return (
      <Row gutter={[20, 20]} >
        <Col xs={24} sm={12} md={8} lg={8} xl={6}>
          <Space style={{ width: "30%" }} direction="vertical">
            <Card style={{ gap: "20vh", width: "30%" }}>
              <Skeleton.Image className="!w-fill !h-[10rem] bg-red-500"  />
              {/* <Skeleton
                round
                style={{ width: "70%" }}
                paragraph={{ rows: 2, style: { marginTop: 10 } }}
              /> */}
            </Card>
          </Space>
        </Col>
      </Row>
    );
  }

  if(type === "circle"){
    return(
        <Skeleton.Avatar size="large" shape="circle" />
    )
  }

  return null
};

export default ShimmerComponent;
