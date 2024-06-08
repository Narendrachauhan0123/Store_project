"use client";

import { API_ENDPOINTS } from "@api/api-endpoints";
import http from "@api/http";
import GlobalSection from "@components/globalSection";
import OrderInvoicePage from "@components/orders/orderInvoice";
import { IOrder } from "@interfaces/Order";
import { useEffect, useState } from "react";

export default function OrderDetail({ orderId }: { orderId: number | string }) {
    const [order, setOrder] = useState({} as IOrder);

    const getOrderDetail = async () => {
        try {
            const { data } = await http.get(API_ENDPOINTS.ORDERS + "/" + orderId);
            if (data) setOrder(data);
        } catch (error) {

        }
    }

    useEffect(() => {
        getOrderDetail()
    }, []);

    return (
        <div>
            {order && <OrderInvoicePage order={order} />}
        </div>
    );
}
