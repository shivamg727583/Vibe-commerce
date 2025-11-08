import axios from 'axios';
const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/' });


API.interceptors.request.use(config => {
const token = localStorage.getItem('token');
if (token) config.headers.Authorization = `Bearer ${token}`;
return config;
});


export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getProducts = () => API.get('/products');
export const getCart = () => API.get('/cart');
export const addToCart = (payload) => API.post('/cart', payload);
export const updateCart = (payload) => API.put('/cart', payload);
export const removeFromCart = (id) => API.delete(`/cart/${id}`);
export const checkout = (items) => API.post('/checkout', { items });
export const checkoutHistory = () => API.get('/checkout/history');
export const getProfile = () => API.get('/profile');
