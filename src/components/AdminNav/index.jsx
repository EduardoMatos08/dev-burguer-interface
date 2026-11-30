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
import {
	CaretRightIcon,
	ListBulletsIcon,
	NotepadIcon,
	PackageIcon,
	ShoppingCartIcon,
	SignOutIcon,
} from "@phosphor-icons/react";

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
					<Liks href="/admin/pedidos" $isActive={pathname === "/admin/pedidos"}>
						<NotepadIcon />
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
						<PackageIcon />
						<span>Produtos</span>
						<CaretRightIcon id="simple-arrow" />
					</ProductMenuButton>

					{isProductsOpen && (
						<SubLinks>
							<Liks
								href="/admin/produtos"
								$isActive={pathname === "/admin/produtos"}
							>
								<ListBulletsIcon />
								Listar Produtos
							</Liks>
							<Liks
								href="/admin/novo-produto"
								$isActive={pathname === "/admin/novo-produto"}
							>
								<ShoppingCartIcon />
								Adicionar Produto
							</Liks>
						</SubLinks>
					)}
				</TopLinks>
				<Signout onClick={logoutUser}>
					<SignOutIcon />
					Sair
				</Signout>
			</ButtonsDiv>
		</Container>
	);
};
