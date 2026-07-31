import api from "../api/axios";

const placeCodOrder = async () => {
    const response = await api.post("/orders/cod", {
        paymentMethod: "COD",
    });

    return response.data;
};

const getMyOrders = async () => {
    const response = await api.get("/orders");
    return response.data;
};

const getOrderById = async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
};

export default {
    placeCodOrder,
    getMyOrders,
    getOrderById,
};