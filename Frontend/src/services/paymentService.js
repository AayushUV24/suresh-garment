import api from "../api/axios";

const createRazorpayOrder = async () => {
    const response = await api.post(
        "/payments/razorpay/create-order"
    );

    return response.data;
};

const verifyRazorpayPayment = async (paymentData) => {
    const response = await api.post(
        "/payments/razorpay/verify",
        paymentData
    );

    return response.data;
};

export default {
    createRazorpayOrder,
    verifyRazorpayPayment,
};