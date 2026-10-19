import { Outlet } from "react-router-dom";

// Layout público do app: todos os usuários compartilham o cabeçalho e o rodapé,
// enquanto a página específica é renderizada no Outlet conforme a rota atual.
import { Header, Footer } from "../../components/index.js";

export default function UserLayout() {
	return (
		<>
			<Header />
			<Outlet />
			<Footer />
		</>
	);
}
