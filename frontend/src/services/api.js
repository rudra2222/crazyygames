import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});


api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});


api.interceptors.response.use((response) => {
    return response;
}, (error) => {
    if (error.response?.status === 401) {
        // Token is invalid or expired
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
    return Promise.reject(error);
});

export const fetchGames = async () => {
    try {
        const response = await api.get('/games');
        return response.data;
    } catch (error) {
        console.error("Error fetching games:", error.response?.data?.message || error.message);
        return [];
    }
};

export const registerUser = async (userData) => {
    try {
        const response = await api.post('/users/register', userData);
        return response.data;
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Registration failed';
        console.error("Registration error:", errorMsg);
        throw new Error(errorMsg);
    }
};

export const loginUser = async (credentials) => {
    try {
        const response = await api.post('/users/login', credentials);
        return response.data;
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Login failed';
        console.error("Login error:", errorMsg);
        throw new Error(errorMsg);
    }
};

// BLOGS
export const fetchBlogs = async () => {
    try {
        const response = await api.get('/blogs');
        return response.data.data.blogs;
    } catch (error) {
        console.error("Error fetching blogs:", error);
        return [];
    }
};

export const fetchBlogById = async (id) => {
    try {
        const response = await api.get(`/blogs/${id}`);
        return response.data.data.blog;
    } catch (error) {
        console.error("Error fetching blog:", error);
        throw error;
    }
};

export const createBlog = async (blogData) => {
    const response = await api.post('/blogs', blogData);
    return response.data;
};

export const updateBlog = async (id, blogData) => {
    const response = await api.patch(`/blogs/${id}`, blogData);
    return response.data;
};

export const deleteBlog = async (id) => {
    const response = await api.delete(`/blogs/${id}`);
    return response.data;
};
