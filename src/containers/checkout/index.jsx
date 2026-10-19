import { Elements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";
import stripePromisse from "../../config/stripeConfig";
import { CheckoutForm } from "../../components";
import { Container } from "./styles";

export const Checkout = () => {
	const location = useLocation();

	const {
		state: { clientSecret },
	} = location;
	if (!clientSecret) return <div>Erro: clientSecret ausente</div>;

	return (
		<Container>
			<Elements stripe={stripePromisse} options={{ clientSecret }}>
				<CheckoutForm />
			</Elements>
		</Container>
	);
};
