import {
	ContainerItemsDiv,
	ProductImage,
	ProductName,
	ProductPrice,
	ProductInfo,
	CartButton,
	CartButtonImg,
	FakeContainer,
} from "./styles.js";

import CartButtonSrc from "../../assets/cart-button-img.svg";
import { formatPrice } from "../../utils/formatPrice.js";

// Importação dos Hooks
import { useCart } from "../../hooks/CartContext.jsx";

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
				<CartButtonImg src={CartButtonSrc} />
			</CartButton>
		</ContainerItemsDiv>
	);
};
