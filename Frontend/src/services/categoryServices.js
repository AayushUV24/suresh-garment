import api from "../api/axios";

const getCategories = async () => {
    const response = await api.get("/categories");
    return response.data;
};

const categoryService = {
    getCategories,
};

export default categoryService;