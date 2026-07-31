import api from "../api/axios";

const getAllProducts = async () => {
    const response = await api.get("/products");
    return response.data;
};

const getProductById = async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
};

const getFeaturedProducts = async () => {
    const response = await api.get("/products/featured");
    return response.data;
};

const getTrendingProducts = async () => {
    const response = await api.get("/products/trending");
    return response.data;
};

const getNewArrivals = async () => {
    const response = await api.get("/products/new-arrivals");
    return response.data;
};

const getSimilarProducts = async (id) => {
    const response = await api.get(
        `/products/${id}/similar`
    );

    return response.data;
};

export default {
    getAllProducts,
    getProductById,
    getFeaturedProducts,
    getTrendingProducts,
    getNewArrivals,
    getSimilarProducts,
};