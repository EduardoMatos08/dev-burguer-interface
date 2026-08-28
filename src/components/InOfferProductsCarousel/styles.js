import styled from "styled-components";

export const ContainerCarousel = styled.div`
    padding: 0 20px;

    h2 {
        text-align: center;
        font-size: 2rem;
        color: #61A120;
        text-transform: uppercase;
        margin-bottom: 8px;
        font-weight: 700;
    }

    h2::after {
        content: '';
        display: block;
        width: 60px;
        height: 3px;
        background: #61A120;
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
        height: 100%;
    }
`;

export const ArrowButton = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    color: #7B2D8B;
    flex-shrink: 0;
    width: 40px;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10rem;
    font-weight: 100;
    line-height: 1;
    transition: opacity 0.2s;

    &:disabled {
        opacity: 0.2;
        cursor: default;
    }
`;