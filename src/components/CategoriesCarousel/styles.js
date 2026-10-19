import { Link } from "react-router-dom";
import styled from "styled-components";

export const ContainerCarousel = styled.div`
    padding: 40px 20px;

    h2 {
        text-align: center;
        font-size: 2rem;
        color: ${props => props.theme.purple};
        font-weight: 700;
        text-transform: uppercase;
        margin-bottom: 8px;
    }

    h2::after {
        content: '';
        display: block;
        width: 60px;
        height: 3px;
        background: ${props => props.theme.purple};
        margin: 8px auto 24px;
    }
`;

export const CarouselWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    .swiper-area {
        flex: 1;
        min-width: 0;
        position: relative;
        overflow: hidden;

        /* Opacidade nas bordas do eixo X */
        &::before,
        &::after {
            content: '';
            position: absolute;
            top: 0;
            width: 80px;
            height: 100%;
            z-index: 2;
            pointer-events: none;
        }
    }

    .swiper {
        width: 100%;
    }
`;

export const ArrowButton = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    color: ${props => props.theme.purple};
    flex-shrink: 0;
    width: 40px;
    height: 220px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10rem;
    font-weight: 100;
    line-height: 1;
    transition: opacity 0.2s ease-in-out;

    &:disabled {
        opacity: 0.2;
        cursor: default;
    }
`;

export const ContainerItems = styled.div`
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    height: 220px;
    &:hover {
        a {
            text-decoration: underline;
        }
    }
`;

export const CategoryImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 20px;
`;

export const CategoryName = styled(Link)`
    text-decoration: none;
    position: absolute;
    bottom: 16px;
    left: 16px;
    color: white;
    font-size: 1.1rem;
    font-weight: bold;
    background: rgba(0, 0, 0, 0.45);
    padding: 4px 10px;
    border-radius: 6px;
`;
