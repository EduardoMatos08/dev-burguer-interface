import { useState, useEffect, useContext, createContext } from "react";

// Contexto do carrinho: guarda o estado global dos produtos adicionados.
// Ele é consumido por páginas de menu, checkout e resumo do pedido.
const CartContext = createContext({});

export const CartProvider = ({ children }) => {
	const [cartProducts, setCartProducts] = useState([]);

	// - Funções do Carrinho - //

	// Adicionar produto
	function putProductInCart(product) {
		const cartIndex = cartProducts.findIndex((prd) => prd.id === product.id);
		let newProductsInCart = [];
		if (cartIndex >= 0) {
			newProductsInCart = cartProducts.map((prd, idx) =>
				idx === cartIndex ? { ...prd, quantity: prd.quantity + 1 } : prd,
			);
			setCartProducts(newProductsInCart);
			updateLocalStorage(newProductsInCart);
		} else {
			const productToAdd = { ...product, quantity: 1 };
			newProductsInCart = [...cartProducts, productToAdd];
			setCartProducts(newProductsInCart);
			updateLocalStorage(newProductsInCart);
		}
	}

	// Aumentar +1 em quantidade
	function increaseProductQuantity(productId) {
		const newCart = cartProducts.map((prd) =>
			prd.id === productId ? { ...prd, quantity: prd.quantity + 1 } : prd,
		);
		setCartProducts(newCart);
		updateLocalStorage(newCart);
	}

	// Abaixar +1 em quantidade
	function decreaseProductQuantity(productId) {
		const cartIndex = cartProducts.findIndex((prd) => prd.id === productId);
		if (cartIndex >= 0 && cartProducts[cartIndex].quantity > 1) {
			const newCart = cartProducts.map((prd) =>
				prd.id === productId ? { ...prd, quantity: prd.quantity - 1 } : prd,
			);
			setCartProducts(newCart);
			updateLocalStorage(newCart);
		} else {
			deleteProductFromCart(productId);
		}
	}

	// Detelar produto
	function deleteProductFromCart(productId) {
		const newCart = cartProducts.filter((prd) => prd.id !== productId);
		setCartProducts(newCart);
		updateLocalStorage(newCart);
	}

	// Atualizar o LocalStorage
	function updateLocalStorage(products) {
		localStorage.setItem("cartInfo", JSON.stringify(products));
	}

	// Limpar carrinho
	function clearCart() {
		setCartProducts([]);
		updateLocalStorage([]);
	}

	// Carregar carrinho
	useEffect(() => {
		const clientCartData = localStorage.getItem("cartInfo");
		clientCartData?.length > 0
			? setCartProducts(JSON.parse(clientCartData))
			: setCartProducts([]);
	}, []);

	return (
		<CartContext.Provider
			value={{
				cartProducts,
				putProductInCart,
				increaseProductQuantity,
				decreaseProductQuantity,
				deleteProductFromCart,
				clearCart,
			}}
		>
			{children}
		</CartContext.Provider>
	);
};

export const useCart = () => {
	const context = useContext(CartContext);

	if (!context) {
		throw new Error("useCart must be a valid context.");
	} else {
		return context;
	}
};
