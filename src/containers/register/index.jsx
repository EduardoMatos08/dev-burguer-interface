// Form validation and data cachers libraries
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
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
	DivRegister,
	DivRightRegister,
	Form,
	InputContainer,
	Title,
	TitleSpan,
	Link,
} from "./styles.js";

export const Register = () => {
	const navigate = useNavigate();
	// Data Schema validation
	const schema = yup
		.object({
			name: yup.string().required("Nome obrigatório!"),
			email: yup
				.string()
				.email("Digite um endereço de e-mail válido!")
				.required("E-mail obrigatório!"),
			password: yup
				.string()
				.min(6, "A senha deve ter 6 dígitos ou mais!")
				.required("Senha obrigatória!"),
			confirmPassword: yup
				.string()
				.oneOf([yup.ref("password")], "As senhas não são iguais!")
				.required("Confirme sua senha!"),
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
		try {
			const { status } = await api.post(
				"/users",
				{
					name: data.name,
					email: data.email,
					password: data.password,
				},
				{
					validateStatus: () => true,
				},
			);

			if (status === 200 || status === 201) {
				setTimeout(() => {
					navigate("/login");
				}, 1500);
				return toast.success("Cadastro bem sucedido!");
			} else if (status === 409) {
				toast.error("E-mail já cadastrado! Faça o login para continuar");
			} else {
				throw new Error();
			}
		} catch (_error) {
			toast.error("Houve um erro! Tente novamente mais tarde...");
		}
	};

	return (
		<Container>
			<DivLeftLogo>
				<DevBurguerLogo src={Logo} alt="devburguer-logo" />
			</DivLeftLogo>

			<DivRightRegister>
				<DivRegister>
					<Title>
						<TitleSpan>Crie sua Conta</TitleSpan>
					</Title>
					<Form onSubmit={handleSubmit(onSubmit)}>
						<InputContainer>
							<label>Nome</label>
							<input type="text" {...register("name")} />
							<p>
								{
									/* Elvis Operator - Verifica se o campo existe antes de acessar */
									errors?.name?.message
								}
							</p>
						</InputContainer>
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
						<InputContainer>
							<label>Confirmar senha</label>
							<input type="password" {...register("confirmPassword")} />
							<p>{errors?.confirmPassword?.message}</p>
						</InputContainer>
						<Button type="submit">Cadastrar</Button>
					</Form>
					<p>
						Já possui conta? <Link to="/login">Clique aqui.</Link>
					</p>
				</DivRegister>
			</DivRightRegister>
		</Container>
	);
};
