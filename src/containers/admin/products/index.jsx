import { useState, useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { formatPrice } from "../../../utils/formatPrice.js";
import { api } from "../../../services/api.js";
import { PageTitle, ProductImage, EditButton, DeleteButton } from "./styles";
import { CheckCircleIcon, TrashIcon, XCircleIcon } from "@phosphor-icons/react";
import { Pen } from "@phosphor-icons/react/dist/ssr";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const Products = () => {
	const navigate = useNavigate();

	const editProductNavigate = (product) => {
		navigate("/admin/editar-produto", { state: { product } });
	};

	const deleteProduct = async (product) => {
		await toast.promise(api.delete(`/products/${product.id}`), {
			pending: "Deletando produto... Aguarde.",
			error: "Erro ao deletar produto. Tente novamente.",
			success: "Produto deletado com sucesso.",
		});
	};

	const [products, setProducts] = useState([]);

	useEffect(() => {
		const loadProducts = async () => {
			const { data } = await api.get("/products");
			setProducts(data);
		};
		loadProducts();
	}, [products]);

	return (
		<>
			<PageTitle>
				Administrador {">"} <span>Produtos</span>
			</PageTitle>

			<TableContainer component={Paper}>
				<Table sx={{ minWidth: 650 }} aria-label="simple table">
					<TableHead>
						<TableRow>
							<TableCell style={{ fontSize: "18px", fontWeight: "bold" }}>
								Nome
							</TableCell>
							<TableCell
								style={{ fontSize: "18px", fontWeight: "bold" }}
								align="center"
							>
								Preco
							</TableCell>
							<TableCell
								style={{ fontSize: "18px", fontWeight: "bold" }}
								align="center"
							>
								Em oferta
							</TableCell>
							<TableCell
								style={{ fontSize: "18px", fontWeight: "bold" }}
								align="center"
							>
								Imagem
							</TableCell>
							<TableCell
								style={{ fontSize: "18px", fontWeight: "bold" }}
								align="center"
							>
								Editar
							</TableCell>
							<TableCell
								style={{ fontSize: "18px", fontWeight: "bold" }}
								align="center"
							>
								Excluir
							</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{products.map((product) => (
							<TableRow
								key={product.id}
								sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
							>
								<TableCell component="th" scope="product">
									{product.name}
								</TableCell>
								<TableCell align="center">
									{formatPrice(product.price)}
								</TableCell>
								<TableCell align="center">
									{!product.in_offer ? (
										<XCircleIcon size={32} color="#ff000d" />
									) : (
										<CheckCircleIcon size={32} color="#37ff00" />
									)}
								</TableCell>
								<TableCell align="center">
									<ProductImage src={product.url} />
								</TableCell>
								<TableCell align="center">
									<EditButton onClick={() => editProductNavigate(product)}>
										<Pen size={"25px"} />
									</EditButton>
								</TableCell>
								<TableCell align="center">
									<DeleteButton onClick={() => deleteProduct(product)}>
										<TrashIcon size={"25px"} />
									</DeleteButton>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</>
	);
};
