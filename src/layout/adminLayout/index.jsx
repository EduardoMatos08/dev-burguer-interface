import { Outlet, Navigate } from "react-router-dom";
import { AdminNav } from "../../components";
import { Container } from "./styles";
import { Footer } from "../../components";

// Layout administrativo com proteção por role.
// Se o usuário não for administrador, o app redireciona para /login antes de renderizar as telas internas.
export default function AdminLayout() {
	const isAdmin =
		JSON.parse(localStorage.getItem("userData") ?? "{}")?.admin ?? false;

	return isAdmin ? (
		<>
			<Container>
				<AdminNav />
				<main>
					<section>
						<Outlet />
					</section>
				</main>
			</Container>
			<Footer />
		</>
	) : (
		<Navigate to="/login" />
	);
}
