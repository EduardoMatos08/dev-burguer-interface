// Components
import { Container, TopDiv, BottomDiv, ActivityArea } from "./styles.js";
import { CartItems, CartResume } from "../../components";
// Source
import DevBurguerLogo from "../../assets/devburguer-logo.svg";

export const Cart = () => {
	return (
		<Container>
			<TopDiv>
				<img src={DevBurguerLogo} alt="devburguer-logo" />
			</TopDiv>
			<BottomDiv>
				<h1>
					Checkout - Pedidos
					<hr />
				</h1>
				<ActivityArea>
					<CartItems />
					<CartResume />
				</ActivityArea>
			</BottomDiv>
		</Container>
	);
};
