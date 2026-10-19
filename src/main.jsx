import React from "react";
import ReactDOM from "react-dom/client";
// Importação do BrowserRouter e da rota personalizada.
// O Router centraliza todas as telas do app e decide qual componente renderizar pela URL.
import { BrowserRouter } from "react-router-dom";
import { Router } from "./routes";
// AppProvider compõe os providers globais de autenticação e carrinho.
// Isso permite que qualquer tela acesse dados do usuário e do carrinho sem passar props manualmente.
import AppProvider from "./hooks/index.jsx";
// Notificações Personalizadas.
import { Slide, ToastContainer } from "react-toastify";
// Global Styles: reset visual e tokens base do projeto.
import GlobalStyles from "./styles/globalStyles";
// Temas: centraliza paleta e estilos compartilhados em toda a aplicação.
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "./styles/themes/default.js";
// Stripe: encapsula o pagamento no mesmo contexto da aplicação.
import { Elements } from "@stripe/react-stripe-js";
import stripePromisse from "./config/stripeConfig";

// Ponto de entrada da aplicação: monta a árvore principal para os providers, roteamento e UI global.
ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<ThemeProvider theme={defaultTheme}>
			<AppProvider>
				<Elements stripe={stripePromisse}>
					<BrowserRouter>
						<Router />
					</BrowserRouter>
				</Elements>
				<GlobalStyles />
				<ToastContainer
					position="bottom-left"
					autoClose={5000}
					hideProgressBar={false}
					newestOnTop={false}
					closeOnClick={false}
					rtl={false}
					pauseOnFocusLoss
					draggable
					pauseOnHover
					theme="colored"
					transition={Slide}
				/>
			</AppProvider>
		</ThemeProvider>
	</React.StrictMode>,
);
