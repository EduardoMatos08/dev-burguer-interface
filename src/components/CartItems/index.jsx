import {
	Container,
	CartTable,
	TableHead,
	TableBody,
	TableRow,
	ButtonQuantity,
	LeftActiveArea,
} from "./styles";

import { useCart } from "../../hooks/CartContext";

import { formatPrice } from "../../utils/formatPrice";

export const CartItems = () => {
	const { decreaseProductQuantity, increaseProductQuantity, cartProducts } =
		useCart();
	const products = cartProducts;
	return (
		<Container>
			<LeftActiveArea>
				{products?.length > 0 ? (
					<CartTable>
						<TableHead>
							<TableRow>
								<th id="items">Itens</th>
								<th className="items-info">Preço</th>
								<th id="items-quantity">Quantidade</th>
								<th className="items-info">Total</th>
							</TableRow>
						</TableHead>
						<TableBody>
							{products.map((product) => (
								<TableRow key={product.id}>
									<td className="product-identity">
										<img src={product.url} alt={product.name} />
										<p>{product.name}</p>
									</td>
									<td>
										<p>{formatPrice(product.price)}</p>
									</td>
									<td>
										<div className="product-quantity">
											<ButtonQuantity
												onClick={() => decreaseProductQuantity(product.id)}
											>
												-
											</ButtonQuantity>
											<p>{product.quantity}</p>
											<ButtonQuantity
												onClick={() => increaseProductQuantity(product.id)}
											>
												+
											</ButtonQuantity>
										</div>
									</td>
									<td>
										<p>{formatPrice(product.price * product.quantity)}</p>
									</td>
								</TableRow>
							))}
						</TableBody>
					</CartTable>
				) : (
					<h2>{`Nenhum item no carrinho...⠀:(`}</h2>
				)}
			</LeftActiveArea>
			<a href="/menu">{"< Adicionar mais produtos"}</a>
		</Container>
	);
};
