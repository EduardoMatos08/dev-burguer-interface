import { FooterDiv } from "./styles.js";

export const Footer = () => {
	const currentYear = new Date().getFullYear();
	return (
		<FooterDiv>
			<p>
				Desenvolvido por DevClub - {currentYear} - Todos os direitos reservados
			</p>
		</FooterDiv>
	);
};
