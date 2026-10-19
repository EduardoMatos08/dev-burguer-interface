import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useState, useId, Fragment } from "react";
import { formatPrice } from "../../../utils/formatPrice";
import { api } from "../../../services/api.js";

// Cada linha da tabela representa um pedido e contém um bloco colapsável com detalhes do histórico.
// Esse componente é chamado dentro da tela de pedidos para renderizar cada registro individualmente.
export function Row({ row, onStatusChange, statusOptions }) {
	const [open, setOpen] = useState(false);
	const detailsId = useId();

	const totalPrice = row.products.reduce((sum, product) => {
		return sum + product.price * product.quantity;
	}, 0);

	const handleStatusChange = async (event) => {
		const nextStatus = event.target.value;

		try {
			await api.put(`/orders/${row.orderId}`, { status: nextStatus });
			onStatusChange(row.orderId, nextStatus);
		} catch (error) {
			console.error("Erro ao atualizar status do pedido:", error);
		}
	};

	return (
		<Fragment>
			<TableRow sx={{ "& > .MuiTableCell-root": { borderBottom: "unset" } }}>
				<TableCell>
					<IconButton
						aria-label={open ? "collapse row" : "expand row"}
						aria-expanded={open}
						aria-controls={detailsId}
						size="small"
						onClick={() => setOpen(!open)}
					>
						{open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
					</IconButton>
				</TableCell>
				<TableCell component="th" scope="row">
					{row.orderId.slice(-6)}
				</TableCell>
				<TableCell align="right">{row.userName}</TableCell>
				<TableCell align="right">{row.products.length}</TableCell>
				<TableCell align="right">
					<Select
						value={row.status}
						onChange={handleStatusChange}
						size="small"
						variant="standard"
					>
						{statusOptions.map((status) => (
							<MenuItem key={status} value={status}>
								{status}
							</MenuItem>
						))}
					</Select>
				</TableCell>
				<TableCell align="right">{row.createdAt}</TableCell>
			</TableRow>
			<TableRow id={detailsId} aria-hidden={!open ? true : undefined}>
				<TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
					<Collapse in={open} timeout="auto" unmountOnExit>
						<Box sx={{ margin: 1 }}>
							<Typography variant="h6" gutterBottom component="div">
								Detalhes do pedido
							</Typography>
							<Table size="small" aria-label="products table">
								<TableHead>
									<TableRow>
										<TableCell>Produto</TableCell>
										<TableCell align="right">Quantidade</TableCell>
										<TableCell align="right">Preço unitário</TableCell>
										<TableCell align="right">Subtotal</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{row.products.map((product) => (
										<TableRow key={`${row.orderId}-${product.id}`}>
											<TableCell component="th" scope="row">
												{product.name}
											</TableCell>
											<TableCell align="right">{product.quantity}</TableCell>
											<TableCell align="right">
												{formatPrice(product.price)}
											</TableCell>
											<TableCell align="right">
												{formatPrice(product.price * product.quantity)}
											</TableCell>
										</TableRow>
									))}
									<TableRow>
										<TableCell colSpan={3}>
											<strong>Total</strong>
										</TableCell>
										<TableCell align="right">
											<strong>{formatPrice(totalPrice)}</strong>
										</TableCell>
									</TableRow>
								</TableBody>
							</Table>
						</Box>
					</Collapse>
				</TableCell>
			</TableRow>
		</Fragment>
	);
}

Row.propTypes = {
	row: PropTypes.shape({
		createdAt: PropTypes.string.isRequired,
		orderId: PropTypes.string.isRequired,
		products: PropTypes.arrayOf(
			PropTypes.shape({
				id: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
					.isRequired,
				name: PropTypes.string.isRequired,
				price: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
					.isRequired,
				quantity: PropTypes.number.isRequired,
			}),
		).isRequired,
		status: PropTypes.string.isRequired,
		userName: PropTypes.string.isRequired,
	}).isRequired,
	onStatusChange: PropTypes.func.isRequired,
	statusOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
};
