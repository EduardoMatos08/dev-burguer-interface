import { api } from "../../services/api.js";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { ContainerCarousel, CarouselWrapper, ArrowButton } from "./styles.js";

import { ContainerItems } from "../ContainerItems/index.jsx";

export const InOfferProductsCarousel = () => {
	const [products, setProducts] = useState([]);
	const swiperRef = useRef(null);

	useEffect(() => {
		async function loadProducts() {
			const res = await api.get("/products");
			setProducts(res.data);
		}
		loadProducts();
	}, []);

	return (
		<ContainerCarousel>
			<h2>OFERTAS DO DIA</h2>
			<CarouselWrapper>
				<ArrowButton onClick={() => swiperRef.current?.slidePrev()}>
					&#8249;
				</ArrowButton>

				<div style={{ padding: "25px 0" }} className="swiper-area">
					<Swiper
						style={{ padding: "25px 0" }}
						onSwiper={(swiper) => (swiperRef.current = swiper)}
						slidesPerView={3}
						spaceBetween={20}
						breakpoints={{
							0: { slidesPerView: 1 },
							464: { slidesPerView: 2 },
							1000: { slidesPerView: 3 },
							1500: { slidesPerView: 4 },
						}}
					>
						{products
							.filter((product) => product.in_offer)
							.map((product) => (
								<SwiperSlide
									style={{ padding: "20px 50px", width: "min-content" }}
									key={product.id}
								>
									<ContainerItems product={product} />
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
