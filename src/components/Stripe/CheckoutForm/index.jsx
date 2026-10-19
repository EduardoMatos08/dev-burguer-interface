import { useState } from "react";
import {
	PaymentElement,
	useStripe,
	useElements,
} from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";
import "./styles.css";
import { useCart } from "../../../hooks/CartContext";
import { useNavigate } from "react-router-dom";
import { api } from "../../../services/api";
import { toast } from "react-toastify";

export const CheckoutForm = () => {
	const location = useLocation();
	const stripe = useStripe();
	const elements = useElements();
	const navigate = useNavigate();

	const { cartProducts, clearCart } = useCart();
	const productsInCart = cartProducts;

	const {
		state: { _dpmCheckeLink },
	} = location;

	const [message] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!stripe || !elements) {
			console.error("Stripe nao carregou corretamente");
			return;
		}

		setIsLoading(true);

		const { error, paymentIntent } = await stripe.confirmPayment({
			elements,
			redirect: "if_required",
		});

		if (error) {
			toast.error("Houve um erro! Tente novamente...");
		} else if (paymentIntent && paymentIntent.status === "succeeded") {
			const products = productsInCart.map((product) => {
				return {
					id: product.id,
					quantity: product.quantity,
					price: product.price,
				};
			});

			try {
				const { status } = await api.post(
					"/orders",
					{ products },
					{
						validateStatus: () => true,
					},
				);

				if (status === 200 || status === 201) {
					clearCart();
					toast.success("Pedido enviado!");
					navigate(
						`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`,
					);
				} else if (products.length === 0) {
					navigate(
						`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`,
					);
					toast.error("Não há nenhum item no carrinho.");
				} else {
					throw new Error();
				}
			} catch (_error) {
				navigate(
					`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`,
				);
				toast.error("Houve um erro! Tente novamente...");
			}
		} else {
			navigate(
				`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`,
			);
		}

		setIsLoading(false);
	};

	const paymentElementOptions = {
		layout: "accordion",
	};

	return (
		<form className="form" id="payment-form" onSubmit={handleSubmit}>
			<PaymentElement id="payment-element" options={paymentElementOptions} />
			<button
				className="button"
				disabled={isLoading || !stripe || !elements}
				id="submit"
			>
				<span id="button-text">
					{isLoading ? (
						<div className="spinner" id="spinner"></div>
					) : (
						"Pagar agora"
					)}
				</span>
			</button>
			{/* Show any error or success messages */}
			{message && <div id="payment-message">{message}</div>}
		</form>
	);
};
