import { createBrowserRouter } from "react-router-dom";

import { Login, Register, Home, Menu, Cart } from "../containers";

// Components
import { Footer, Header } from "../components";

export const router = createBrowserRouter([
	{
		// Tela de Login
		path: "/login",
		element: <Login />,
	},
	{
		// Tela de Cadastro
		path: "/register",
		element: <Register />,
	},
	{
		// Tela de Home
		path: "/",
		element: (
			<>
				<Header />
				<Home />
				<Footer />
			</>
		),
	},
	{
		// Tela de Menu
		path: "/menu",
		element: (
			<>
				<Header />
				<Menu />
				<Footer />
			</>
		),
	},
	{
		// Tela de Carrinho
		path: "/carrinho",
		element: (
			<>
				<Header />
				<Cart />
				<Footer />
			</>
		),
	},
]);
