import { api } from "../../services/api.js";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useNavigate } from "react-router-dom";

import {
	ContainerCarousel,
	CarouselWrapper,
	ArrowButton,
	ContainerItems,
	CategoryImage,
	CategoryName,
} from "./styles.js";

export const CategoriesCarousel = () => {
	const [categories, setCategories] = useState([]);
	const swiperRef = useRef(null);
	const navigate = useNavigate();

	useEffect(() => {
		async function loadCategories() {
			const res = await api.get("/categories");
			setCategories(res.data);
		}
		loadCategories();
	}, []);

	return (
		<ContainerCarousel>
			<h2>CATEGORIAS</h2>
			<CarouselWrapper>
				<ArrowButton onClick={() => swiperRef.current?.slidePrev()}>
					&#8249;
				</ArrowButton>

				<div className="swiper-area">
					<Swiper
						onSwiper={(swiper) => (swiperRef.current = swiper)}
						slidesPerView={3}
						spaceBetween={20}
						breakpoints={{
							0: { slidesPerView: 1 },
							464: { slidesPerView: 2 },
							1024: { slidesPerView: 3 },
							3000: { slidesPerView: 5 },
						}}
					>
						{categories.map((category) => (
							<SwiperSlide key={category.id}>
								<ContainerItems
									onClick={() => {
										navigate({
											pathname: "/menu",
											search: `?category_id=${category.id}`,
										});
									}}
								>
									<CategoryImage src={category.url} alt={category.name} />
									<CategoryName>{category.name}</CategoryName>
								</ContainerItems>
							</SwiperSlide>
						))}
					</Swiper>
				</div>

				<ArrowButton onClick={() => swiperRef.current?.slideNext()}>
					&#8250;
				</ArrowButton>
			</CarouselWrapper>
		</ContainerCarousel>
	);
};
