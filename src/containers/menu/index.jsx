// Importação das bibliotecas .js
import { api } from "../../services/api.js";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Importação do conteúdo das páginas
import { ContainerItems } from "../../components";
import {
	Container,
	Banner,
	CategoryMenu,
	CategoryButton,
	ProductsByCategoryContainer,
} from "./styles.js";

export const Menu = () => {
	// Chamada à API para Products
	const [products, setProducts] = useState([]);
	const [filteredProducts, setFilteredProducts] = useState([]);

	useEffect(() => {
		async function loadCategories() {
			const { data } = await api.get("/products");
			const newProducts = [...data];
			setProducts(newProducts);
		}
		loadCategories();
	}, []);

	// Chamada à API para Categories
	const [categories, setCategories] = useState([]);

	const location = useLocation();
	const queryParams = new URLSearchParams(location.search);
	const [activeCategorie, setActiveCategorie] = useState(() => {
		const categoryId = +queryParams.get("category_id");
		if (categoryId) {
			return categoryId;
		} else {
			return 0;
		}
	});

	useEffect(() => {
		const categoryId = Number(
			new URLSearchParams(location.search).get("category_id"),
		);
		setActiveCategorie(categoryId || 0);
	}, [location.search]);

	useEffect(() => {
		async function loadCategories() {
			const { data } = await api.get("/categories");
			const newCategories = [{ id: 0, name: "Todas" }, ...data];
			setCategories(newCategories);
		}
		loadCategories();
	}, []);

	// UseEffect para filtrar o produto de acordo com a alteração na categoria
	useEffect(() => {
		if (activeCategorie === 0) {
			setFilteredProducts(products);
		} else {
			const newFilteredProducts = products.filter(
				(product) => product.category_id === activeCategorie,
			);

			setFilteredProducts(newFilteredProducts);
		}
	}, [products, activeCategorie]);

	return (
		<Container>
			<Banner>
				<h1>
					O MELHOR
					<br /> HAMBÚRGUER <br />
					ESTÁ AQUI!
					<br />
					<span>Esse cardápio está irresistível!</span>
				</h1>
			</Banner>
			<CategoryMenu>
				{categories.map((category) => (
					<CategoryButton
						$isActive={activeCategorie === category.id}
						to={{
							pathname: "/menu",
							search: `?category_id=${category.id}`,
						}}
						key={category.id}
					>
						{category.name}
					</CategoryButton>
				))}
			</CategoryMenu>
			<ProductsByCategoryContainer>
				{filteredProducts.map((product) => (
					<ContainerItems product={product} key={product.id} />
				))}
			</ProductsByCategoryContainer>
		</Container>
	);
};
