// Form validation and data cachers libraries
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
// Importação dos Hooks
import { useUser } from "../../hooks/UserContext.jsx";
// Images
import Logo from "../../assets/devburguer-logo.svg";
// Components
import { Button } from "../../components";
// Serviço de conexão com a API
import { api } from "../../services/api.js";
// Styles
import {
	Container,
	DevBurguerLogo,
	DivLeftLogo,
	DivLogin,
	DivRightLogin,
	Form,
	InputContainer,
	Title,
	TitleSpan,
	Link,
} from "./styles.js";

export const Login = () => {
	// useNavigate() para redirecionamentos
	const navigate = useNavigate();

	const { putUserData } = useUser();

	// Data Schema validation
	const schema = yup
		.object({
			email: yup
				.string()
				.email("Digite um endereço de e-mail válido!")
				.required("E-mail obrigatório!"),
			password: yup.string().required("Senha obrigatória!"),
		})
		.required();
	//
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});

	// Envio de dados para a Api
	const onSubmit = async (data) => {
		const { data: userData } = await toast.promise(
			api.post("/session", {
				email: data.email,
				password: data.password,
			}),
			{
				pending: "Aguarde...",
				success: {
					render() {
						setTimeout(() => {
							if (userData?.admin) {
								navigate("/admin/pedidos");
							} else {
								navigate("/")
							}
						}, 1500);
						return "Login efetuado!";
					},
				},
				error: "Usuário ou senha incorretos!",
			},
		);

		putUserData(userData);

		// localStorage.setItem("token", token);
	};

	return (
		<Container>
			<DivLeftLogo>
				<DevBurguerLogo src={Logo} alt="devburguer-logo" />
			</DivLeftLogo>

			<DivRightLogin>
				<DivLogin>
					<Title>
						Olá, seja bem vindo ao <TitleSpan>Dev Burguer!</TitleSpan>
						<br />
						Acesse com seu <TitleSpan>Login e senha.</TitleSpan>
					</Title>
					<Form onSubmit={handleSubmit(onSubmit)}>
						<InputContainer>
							<label>Email</label>
							<input type="email" {...register("email")} />
							<p>
								{
									/* Elvis Operator - Verifica se o campo existe antes de acessar */
									errors?.email?.message
								}
							</p>
						</InputContainer>
						<InputContainer>
							<label>Senha</label>
							<input type="password" {...register("password")} />
							<p>{errors?.password?.message}</p>
						</InputContainer>
						<Button type="submit">Entrar</Button>
					</Form>
					<p>
						Não possui conta? <Link to="/cadastro">Clique aqui!</Link>
					</p>
				</DivLogin>
			</DivRightLogin>
		</Container>
	);
};
