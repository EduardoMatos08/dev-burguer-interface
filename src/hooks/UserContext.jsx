import { useState, useEffect, useContext, createContext } from "react";
import { api } from "../services/api";

// Contexto do usuário: guarda dados autenticados e valida o token no carregamento do app.
// Esse estado é usado por telas protegidas e por ações como login/logout.
const UserContext = createContext({});

export const UserProvider = ({ children }) => {
	const [userInfo, setUserInfo] = useState({});

	const putUserData = (userInfo) => {
		setUserInfo(userInfo);
		localStorage.setItem("userData", JSON.stringify(userInfo));
	};

	const logout = () => {
		setUserInfo({});
		localStorage.removeItem("userData");
		window.location.replace("/login");
	};

	useEffect(() => {
		const load = async () => {
			const stored = localStorage.getItem("userData");
			if (!stored) return;

			const parsed = JSON.parse(stored);
			try {
				// Chama uma rota conhecida protegida para validar o token (ex: /products)
				await api.get("/products");
				// Se OK, mantém os dados locais de usuário (id/name/email/token)
				setUserInfo(parsed);
			} catch (_err) {
				// falha: remove dados e redireciona para login
				localStorage.removeItem("userData");
				setUserInfo({});
				window.location.replace("/login");
			}
		};
		load();
	}, []);

	return (
		<UserContext.Provider value={{ userInfo, putUserData, logout }}>
			{children}
		</UserContext.Provider>
	);
};

export const useUser = () => {
	const context = useContext(UserContext);

	if (!context) {
		throw new Error("useUser must be a valid context.");
	}
	return context;
};
