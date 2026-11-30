import { useNavigate, useResolvedPath } from "react-router-dom";
import { useMemo } from "react";

// Styles
import {
	HeaderBox,
	FakeHeaderBox,
	Nav,
	LeftNav,
	RightNav,
	DevBurguerLogo,
	PageLinks,
	PageLink,
	Bar,
	UserDiv,
	UserInfos,
	CartNotificationDiv,
} from "./styles.js";

import DevBurguerLogoSrc from "../../assets/devburguer-logo.svg";

// Importação dos Hooks
import { useUser } from "../../hooks/UserContext.jsx";
import { useCart } from "../../hooks/CartContext.jsx";
import { ShoppingCartIcon, UserIcon } from "@phosphor-icons/react";

export const Header = () => {
	const navigate = useNavigate();
	const { pathname } = useResolvedPath();
	const { logout, userInfo } = useUser();

	// Se não estiver logado volta para "/login"
	if (!localStorage.getItem("userData")) {
		navigate("/login");
	}

	// Função de logout:
	// 1 - Remove o userData do localStorage
	// 2 - Navega para "/login"
	function logoutUser() {
		logout();
		navigate("/login");
	}

	const { cartProducts } = useCart();

	const quantityOfAll = useMemo(() => {
		return (Array.isArray(cartProducts) ? cartProducts : []).reduce(
			(sum, prt) => sum + (Number(prt?.quantity) || 0),
			0,
		);
	}, [cartProducts]);

	return (
		<>
			<HeaderBox>
				<Nav>
					<LeftNav>
						<a href="/">
							<DevBurguerLogo src={DevBurguerLogoSrc} alt="Dev Burguer Logo" />
						</a>
						<PageLinks>
							<PageLink href="/" $isActive={pathname === "/"}>
								Home
							</PageLink>
							<Bar>|</Bar>
							<PageLink href="/menu" $isActive={pathname === "/menu"}>
								Cardápio
							</PageLink>
						</PageLinks>
					</LeftNav>
					<RightNav>
						<UserDiv>
							<UserIcon size={32} />
							<UserInfos>
								<p>
									Olá, <span>{userInfo.name}</span>
								</p>
								<button onClick={logoutUser}>Sair</button>
							</UserInfos>
						</UserDiv>
						<CartNotificationDiv>
							<ShoppingCartIcon />
							<span>{quantityOfAll}</span>
							<PageLink href="/carrinho" $isActive={pathname === "/carrinho"}>
								Carrinho
							</PageLink>
						</CartNotificationDiv>
					</RightNav>
				</Nav>
			</HeaderBox>
			<FakeHeaderBox></FakeHeaderBox>
		</>
	);
};
