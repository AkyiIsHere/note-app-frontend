import axios from "axios";
import { baseUrl } from "@/constants/api.url";
import type { loginData } from "@/types";

const api = axios.create({
	baseURL: baseUrl,
	headers: {
		"Content-Type": "application/json",
	},
});

// Add token to request headers if it exists in localStorage
api.interceptors.request.use((config) => {
	// Check if token exists in localStorage
	const token = localStorage.getItem("jwtToken");
	// If token exists, add it to the authorization header
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
});

const login = async(loginData: loginData) => {
    const res = await api.post('auth/login', loginData);
    return res.data;
}

const register = async(resgisterData: loginData) => {
	const res = await api.post('auth/register', resgisterData);
	return res;
}

export {api as default,register, login};