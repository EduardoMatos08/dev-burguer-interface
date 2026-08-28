import axios from "axios";

export const api = axios.create({
	// Mudar esse endereço ao hospedar
	baseURL: "http://localhost:3001",
});

// API de autorização por Token
api.interceptors.request.use((config) => {
	const userData = localStorage.getItem("userData");
	const token = userData && JSON.parse(userData).token
	config.headers.authorization = `Bearer ${token}`;
	return config;
});
