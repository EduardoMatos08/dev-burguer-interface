// Styles
import { Container, WelcomeDiv } from "./styles.js";
// Componentes
// Carousels
import { CategoriesCarousel, InOfferProductsCarousel } from "../../components";

import TopBackground from "../../assets/top-background.svg";

export const Home = () => {
	return (
		<Container>
			<WelcomeDiv>
				<img src={TopBackground} alt="top-background" />
				<h1>Bem-Vindo!</h1>
			</WelcomeDiv>
			<CategoriesCarousel />
			<InOfferProductsCarousel />
		</Container>
	);
};
