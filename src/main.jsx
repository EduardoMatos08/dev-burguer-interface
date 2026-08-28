import React from "react";
import RactDOM from "react-dom/client";
// Importação das Páginas - React Router Dom
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/index.jsx";
// Importação dos Contextos
import AppProvider from "./hooks/index.jsx";
// Notificações Personalizadas
import { Slide, ToastContainer } from "react-toastify";
// Global Styles
import GlobalStyles from "./styles/globalStyles";

RactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<AppProvider>
			<RouterProvider router={router} />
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
	</React.StrictMode>,
);
