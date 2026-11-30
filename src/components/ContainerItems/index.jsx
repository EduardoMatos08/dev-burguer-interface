import {
	ContainerItemsDiv,
	ProductImage,
	ProductName,
	ProductPrice,
	ProductInfo,
	CartButton,
	FakeContainer,
} from "./styles.js";

import { formatPrice } from "../../utils/formatPrice.js";

// Importação dos Hooks
import { useCart } from "../../hooks/CartContext.jsx";
import { BasketIcon } from "@phosphor-icons/react";

export const ContainerItems = ({ product }) => {
	const { putProductInCart } = useCart();
	return (
		<ContainerItemsDiv key={product.id}>
			<FakeContainer />
			<ProductImage src={product.url} alt={product.name} />
			<ProductInfo>
				<ProductName>{product.name}</ProductName>
				<ProductPrice>{formatPrice(product.price)}</ProductPrice>
			</ProductInfo>
			<CartButton onClick={() => putProductInCart(product)}>
				<BasketIcon size={32} />
			</CartButton>
		</ContainerItemsDiv>
	);
};
