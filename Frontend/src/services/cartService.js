import api from "../api/axios";

const getCart = async () => {
    const response = await api.get("/cart");
    return response.data;
};

const addToCart = async (cartData) => {
    const response = await api.post("/cart", cartData);
    return response.data;
};

const updateCartItem = async (itemId, quantity) => {
    const response = await api.patch(`/cart/${itemId}`, {
        quantity,
    });

    return response.data;
};

const removeCartItem = async (itemId) => {
    const response = await api.delete(`/cart/${itemId}`);
    return response.data;
};

const clearCart = async () => {
    const response = await api.delete("/cart");
    return response.data;
};

export default {
    getCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart,
};