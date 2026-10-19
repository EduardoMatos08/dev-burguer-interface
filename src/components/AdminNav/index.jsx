import { useState } from "react";
import {
	Container,
	ButtonsDiv,
	TopLinks,
	Liks,
	Signout,
	ProductMenuButton,
	SubLinks,
} from "./styles";
import { useLocation, useNavigate } from "react-router-dom";
// Importação dos Hooks
import { useUser } from "../../hooks/UserContext.jsx";

export const AdminNav = () => {
	const { pathname } = useLocation();
	const navigate = useNavigate();
	const { logout } = useUser();
	const [isProductsOpen, setIsProductsOpen] = useState(
		pathname === "/admin/produtos" || pathname === "/admin/novo-produto",
	);

	function logoutUser() {
		logout();
		navigate("/login");
	}

	function toggleProductsMenu() {
		setIsProductsOpen((prevState) => !prevState);
	}

	return (
		<Container>
			<img src="../src/assets/devburguer-logo.svg" alt="devburguer-logo" />
			<ButtonsDiv>
				<TopLinks>
					<Liks
						href="/admin/pedidos"
						$isActive={pathname === "/admin/pedidos"}
					>
						<img src="../src/assets/orders-logo.svg" alt="logo-pedido" />
						Pedidos
					</Liks>

					<ProductMenuButton
						type="button"
						$isActive={
							pathname === "/admin/produtos" ||
							pathname === "/admin/novo-produto"
						}
						$isOpen={isProductsOpen}
						onClick={toggleProductsMenu}
						aria-expanded={isProductsOpen}
					>
						<img src="../src/assets/box.svg" alt="caixa" />
						<span>Produtos</span>
						<img
							id="simple-arrow"
							src="../src/assets/simple-arrow.svg"
							alt="flecha"
						/>
					</ProductMenuButton>

					{isProductsOpen && (
						<SubLinks>
							<Liks
								href="/admin/produtos"
								$isActive={pathname === "/admin/produtos"}
							>
								<img src="../src/assets/list.svg" alt="lista" />
								Listar Produtos
							</Liks>
							<Liks
								href="/admin/novo-produto"
								$isActive={pathname === "/admin/novo-produto"}
							>
								<img
									src="../src/assets/cart-plus.svg"
									alt="adicionar-produto"
								/>
								Adicionar Produto
							</Liks>
						</SubLinks>
					)}
				</TopLinks>
				<Signout onClick={logoutUser}>
					<img src="../src/assets/exit.svg" alt="sair" />
					Sair
				</Signout>
			</ButtonsDiv>
		</Container>
	);
};
