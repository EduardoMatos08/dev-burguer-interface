import axios from "axios";

// Instância central da API do frontend.
// Todas as telas que fazem requisição ao backend usam este objeto e herdam a baseURL e autenticação.
export const api = axios.create({
	// Mudar esse endereço ao hospedar
	baseURL: "http://localhost:3001",
});

// Interceptor de requisição: adiciona o token salvo no localStorage em toda chamada autenticada.
api.interceptors.request.use((config) => {
	const userData = localStorage.getItem("userData");
	const token = userData && JSON.parse(userData).token;
	config.headers.authorization = `Bearer ${token}`;
	return config;
});

// Interceptor de resposta: em 401 limpa localStorage e redireciona para login
api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response && error.response.status === 401) {
			localStorage.removeItem("userData");
			window.location.replace("/login");
		}
		return Promise.reject(error);
	},
);
