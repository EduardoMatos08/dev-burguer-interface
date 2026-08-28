import { Container, ResumeContainer, Resume, TopResume } from "./styles";

import { formatPrice } from "../../utils/formatPrice";

import { Button } from "../";

import { useCart } from "../../hooks/CartContext";

export const CartResume = () => {
	const { cartProducts } = useCart();
	const products = cartProducts;
	const itemsSum = products.reduce(
		(sum, product) => sum + product.price * product.quantity,
		0
	);

	const deliveryTax = products && products.length > 0 && itemsSum > 0 ? 500 : 0
	const totalSum = itemsSum + deliveryTax;

	return (
		<Container>
			<ResumeContainer>
				<h2>Resumo do pedido</h2>
				<Resume>
					<TopResume>
						<p>
							Itens<span>{formatPrice(itemsSum)}</span>
						</p>
						<p>
							Taxa de entrega<span>{formatPrice(deliveryTax)}</span>
						</p>
					</TopResume>
					<h2>
						Total<span>{formatPrice(totalSum)}</span>
					</h2>
				</Resume>
			</ResumeContainer>
			<Button>Continuar</Button>
		</Container>
	);
};
