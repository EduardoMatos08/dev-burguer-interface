import { useEffect, useState } from "react";
import { PageTitle } from "./styles";
import { api } from "../../../services/api";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
	ActivitySection,
	NewProductForm,
	InputsSection,
	Label,
	Input,
	CategorySelect,
	SubmitButton,
	LabelUpload,
	ErrorMessage,
	SwitchContainer,
	SwitchButton,
	Handle,
	SwitchLabel,
} from "./styles";
import { useForm, Controller } from "react-hook-form";
import { toast } from "react-toastify";

const schema = yup.object({
	name: yup.string().required("É obrigatório definir o nome do produto!"),
	price: yup
		.number()
		.transform((value, originalValue) => {
			if (typeof originalValue !== "string") {
				return value;
			}

			const normalizedValue = originalValue.trim().replace(",", ".");
			return normalizedValue === "" ? undefined : Number(normalizedValue);
		})
		.positive("O preço precisa ser positivo!")
		.required("É obrigatório definir um preço!")
		.typeError("Informe um preço válido!")
		.test(
			"decimal-places",
			"O preço deve ter no máximo duas casas decimais!",
			(_value, context) => {
				const originalValue = String(context.originalValue ?? "").trim();
				return (
					originalValue === "" || /^\d+(?:[.,]\d{1,2})?$/.test(originalValue)
				);
			},
		),
	category: yup.object().required("É obrigatório definir uma categoria!"),
	in_offer: yup
		.boolean()
		.required("É obrigatório informar se o produto está em oferta!"),
});

export const EditProduct = () => {
	const [fileName, setFileName] = useState(null);
	const [categories, setCategories] = useState([]);

	const navigate = useNavigate();

	const data = useLocation();
	const productData = data.state.product;

	// Carregando as categorias da api assim que a tela inicia
	useEffect(() => {
		async function loadCategories() {
			const res = await api.get("/categories");
			setCategories(res.data);
		}
		loadCategories();
	}, []);

	// No Submit - ReactHookForm / Toast
	const {
		register,
		handleSubmit,
		control,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
		defaultValues: {
			in_offer: Boolean(productData?.in_offer),
		},
	});
	const onSubmit = async (data) => {
		const productFormData = new FormData();

		productFormData.append("name", data.name);
		productFormData.append("price", data.price * 100);
		productFormData.append("category_id", data.category.id);
		productFormData.append("in_offer", String(data.in_offer));

		if (data.file && data.file.length > 0) {
			productFormData.append("file", data.file[0]);
		}

		await toast.promise(
			api.put(`/products/${productData.id}`, productFormData, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			}),
			{
				pending: "Atualizando produto... Aguarde.",
				error: "Erro ao atualizar produto. Tente novamente.",
				success: "Produto atualizado com sucesso.",
			},
		);

		setTimeout(() => {
			navigate("/admin/produtos");
		}, 1000);
	};

	return (
		<>
			<PageTitle>
				Administrador {">"} <span>Editar produto</span>
			</PageTitle>
			<ActivitySection>
				<NewProductForm onSubmit={handleSubmit(onSubmit)}>
					<InputsSection>
						<Label>Nome</Label>
						<Input
							{...register("name")}
							type="text"
							defaultValue={productData.name}
							onChange={(e) => setValor(e.target.value)}
						/>
						<ErrorMessage>{errors?.name?.message}</ErrorMessage>
					</InputsSection>

					<InputsSection>
						<Label>Preço</Label>
						<Input
							{...register("price")}
							type="text"
							inputMode="decimal"
							placeholder="0,00"
							defaultValue={productData.price / 100}
						/>
						<ErrorMessage>{errors?.price?.message}</ErrorMessage>
					</InputsSection>

					<InputsSection>
						<LabelUpload>
							<input
								type="file"
								accept="image/png, image/jpeg, image/svg+xml"
								{...register("file", {
									onChange: (event) => {
										const file = event.target.files?.[0];
										setFileName(file ? file.name : null);
									},
								})}
							/>

							{fileName || productData.path}
						</LabelUpload>
						<ErrorMessage>{errors?.file?.message}</ErrorMessage>
					</InputsSection>

					<InputsSection>
						<Label>Categoria</Label>
						<Controller
							name="category"
							control={control}
							defaultValue={productData.category}
							render={({ field }) => (
								<CategorySelect
									{...field}
									options={categories}
									getOptionLabel={(category) => category.name}
									getOptionValue={(category) => category.id}
									placeholder="Selecione uma categoria"
									menuPortalTarget={document.body}
									defaultValue={productData.category}
								/>
							)}
						/>
						<ErrorMessage>{errors?.category?.message}</ErrorMessage>
					</InputsSection>

					<InputsSection>
						<Label>Oferta</Label>
						<Controller
							name="in_offer"
							control={control}
							render={({ field: { value, onChange } }) => (
								<SwitchContainer>
									<SwitchButton
										$active={Boolean(value)}
										type="button"
										onClick={() => onChange(!value)}
										aria-pressed={Boolean(value)}
									>
										<Handle $active={Boolean(value)} />
									</SwitchButton>
									<SwitchLabel $active={Boolean(value)}>
										{value ? "Valor de oferta" : "Valor normal"}
									</SwitchLabel>
								</SwitchContainer>
							)}
						/>
						<ErrorMessage>{errors?.in_offer?.message}</ErrorMessage>
					</InputsSection>

					<SubmitButton type="submit">Atuaizar Produto</SubmitButton>
				</NewProductForm>
			</ActivitySection>
		</>
	);
};
