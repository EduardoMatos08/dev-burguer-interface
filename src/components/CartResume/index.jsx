import { Container, ResumeContainer, Resume, TopResume } from "./styles";

import { formatPrice } from "../../utils/formatPrice";

import { Button } from "../";

import { useCart } from "../../hooks/CartContext";
import { toast } from "react-toastify";
import { api } from "../../services/api";
import { useNavigate } from "react-router-dom";

export const CartResume = () => {
	const navigate = useNavigate();

	const { cartProducts } = useCart();
	const productsInCart = cartProducts;
	const itemsSum = productsInCart.reduce(
		(sum, product) => sum + product.price * product.quantity,
		0,
	);

	const submitOrder = async () => {
		const products = productsInCart.map((product) => {
			return {
				id: product.id,
				quantity: product.quantity,
				price: product.price,
			};
		});

		try {
			const { data } = await api.post("/create-payment-intent", { products });

			navigate("/checkout", { state: data });
		} catch (_error) {
			toast.error("Houve um erro! Tente novamente...");
		}
	};

	const deliveryTax =
		productsInCart && productsInCart.length > 0 && itemsSum > 0 ? 500 : 0;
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
			<Button onClick={() => submitOrder()}>Continuar</Button>
		</Container>
	);
};
