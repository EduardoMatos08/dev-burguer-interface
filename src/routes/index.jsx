import { Routes, Route } from "react-router-dom";

// Importa as telas exportadas do módulo central de containers.
// Este arquivo é o ponto de entrada para a navegação do app, e as rotas abaixo dizem
// qual componente renderizar para cada URL.
import {
	Login,
	Register,
	Home,
	Menu,
	Cart,
	Checkout,
	PaymentComplete,
	Orders,
	Products,
	NewProduct,
	EditProduct,
} from "../containers";

// Components
import UserLayout from "../layout/userLayout";
import AdminLayout from "../layout/adminLayout";

export const Router = () => {
	return (
		<Routes>
			<Route path="/cadastro" element={<Register />} />
			<Route path="/login" element={<Login />} />
			<Route path="/" element={<UserLayout />}>
				<Route path="/" element={<Home />} />
				<Route path="/menu" element={<Menu />} />
				<Route path="/carrinho" element={<Cart />} />
				<Route path="/checkout" element={<Checkout />} />
				<Route path="/complete" element={<PaymentComplete />} />
			</Route>

			<Route path="/admin" element={<AdminLayout />}>
				<Route path="/admin/pedidos" element={<Orders />} />
				<Route path="/admin/produtos" element={<Products />} />
				<Route path="/admin/novo-produto" element={<NewProduct />} />
				<Route path="/admin/editar-produto" element={<EditProduct />} />
			</Route>
		</Routes>
	);
};
