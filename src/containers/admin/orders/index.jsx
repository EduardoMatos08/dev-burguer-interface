import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Row } from "./row.jsx";

import { useState, useEffect } from "react";

// Tela de pedidos do admin: controla filtros de status e renderiza a grade de itens.
// A exportação desta função é consumida pela rota /admin/pedidos em src/routes/index.jsx.
import {
	PageTitle,
	ActivitySection,
	FilterButtons,
	FilterButton,
} from "./styles";
import { api } from "../../../services/api.js";

const ORDER_STATUS_OPTIONS = [
	"Pedido realizado",
	"Em preparação",
	"Pedido pronto",
	"Pedido a caminho",
	"Entregue",
];

const normalizeStatus = (status) => {
	const raw = String(status ?? "")
		.trim()
		.toLowerCase();

	if (raw.includes("entreg")) return "Entregue";
	if (raw.includes("caminho")) return "Pedido a caminho";
	if (raw.includes("prepara")) return "Em preparação";
	if (raw.includes("pronto")) return "Pedido pronto";
	return "Pedido realizado";
};

export const Orders = () => {
	// Definição dos pedidos vindos da API.
	const [orders, setOrders] = useState([]);

	useEffect(() => {
		async function loadOrders() {
			try {
				const { data } = await api.get("/orders");
				const orderedData = [...data].sort(
					(a, b) => new Date(b.createdAt) - new Date(a.createdAt),
				);
				setOrders(orderedData);
			} catch (error) {
				console.error("Erro ao carregar pedidos:", error);
			}
		}

		loadOrders();
	}, []);

	const [filterActive, setFilterActive] = useState("all");

	const changeFilter = (filter) => {
		setFilterActive(filter);
	};

	const handleStatusChange = (orderId, nextStatus) => {
		setOrders((currentOrders) =>
			currentOrders.map((order) =>
				order._id === orderId ? { ...order, status: nextStatus } : order,
			),
		);
	};

	const rows = orders.map((order) => ({
		orderId: order._id,
		userName: order.user?.name ?? "Cliente desconhecido",
		createdAt: new Date(order.createdAt).toLocaleDateString("pt-BR"),
		status: normalizeStatus(order.status),
		products: order.products ?? [],
	}));

	const filteredRows = rows.filter((row) => {
		if (filterActive === "all") return true;
		if (filterActive === "pending") {
			return normalizeStatus(row.status) === "Pedido realizado";
		}
		if (filterActive === "ready") {
			return normalizeStatus(row.status) === "Pedido pronto";
		}
		if (filterActive === "in-preparation") {
			return normalizeStatus(row.status) === "Em preparação";
		}
		if (filterActive === "on_the_way") {
			return normalizeStatus(row.status) === "Pedido a caminho";
		}
		if (filterActive === "delivered") {
			return normalizeStatus(row.status) === "Entregue";
		}
		return true;
	});

	return (
		<>
			<PageTitle>
				Administrador {">"} <span>Pedidos</span>
			</PageTitle>
			<ActivitySection>
				<FilterButtons>
					<FilterButton
						onClick={() => changeFilter("all")}
						$isActive={filterActive === "all"}
					>
						Todos
					</FilterButton>
					<FilterButton
						onClick={() => changeFilter("pending")}
						$isActive={filterActive === "pending"}
					>
						Pedido realizado
					</FilterButton>
					<FilterButton
						onClick={() => changeFilter("in-preparation")}
						$isActive={filterActive === "in-preparation"}
					>
						Em preparação
					</FilterButton>
					<FilterButton
						onClick={() => changeFilter("ready")}
						$isActive={filterActive === "ready"}
					>
						Pedido pronto
					</FilterButton>
					<FilterButton
						onClick={() => changeFilter("on_the_way")}
						$isActive={filterActive === "on_the_way"}
					>
						Pedido a caminho
					</FilterButton>
					<FilterButton
						onClick={() => changeFilter("delivered")}
						$isActive={filterActive === "delivered"}
					>
						Entregue
					</FilterButton>
				</FilterButtons>
			</ActivitySection>
			<TableContainer style={{ maxHeight: "60vh" }} component={Paper}>
				<Table aria-label="collapsible table">
					<TableHead>
						<TableRow>
							<TableCell />
							<TableCell>Pedido</TableCell>
							<TableCell align="right">Cliente</TableCell>
							<TableCell align="right">Itens</TableCell>
							<TableCell align="right">Status</TableCell>
							<TableCell align="right">Data</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{filteredRows.map((row) => (
							<Row
								key={row.orderId}
								row={row}
								onStatusChange={handleStatusChange}
								statusOptions={ORDER_STATUS_OPTIONS}
							/>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</>
	);
};

export default Orders;
