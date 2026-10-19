import { UserProvider } from "./UserContext";
import { CartProvider } from "./CartContext";

// Este componente agrega os providers globais do app.
// Qualquer tela pode consumir dados do usuário e do carrinho sem depender de props longas.
const AppProvider = ({ children }) => {
	return (
		<UserProvider>
			<CartProvider>{children}</CartProvider>
		</UserProvider>
	);
};

export default AppProvider;
