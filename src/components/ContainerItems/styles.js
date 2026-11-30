import styled from "styled-components";

export const FakeContainer = styled.div`
    z-index: -1;
    position: absolute;
    background-color: ${props => props.theme.white};
    height: 70%;
    width: 100%;
    bottom: 0;
    border-radius: 12px;
    box-shadow: #00000038 0px 0px 10px 10px;
`;

export const ContainerItemsDiv = styled.div`
    position: relative;
    overflow: visible;
    cursor: default;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background: none;
    min-width: 300px;
    height: 300px;
    border: none;
    z-index: 0;
    transition: all ease-in-out 0.1s;
    border-radius: 12px;
    &:hover {
        transform: scale(1.075);
    }
`;

export const ProductInfo = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    align-items: center;
    flex: 1;
    justify-content: center;
    margin-bottom: 12px;
`;

export const ProductImage = styled.img`
    width: 100%;
    max-height: 135px;
    object-fit: contain;
`;

export const ProductName = styled.span`
    color: ${props => props.theme.orange};
    font-size: 0.95rem;
    font-weight: bold;
    text-align: center;
    padding: 8px 10px;
    border-radius: 6px;
    line-height: 1.2;
`;

export const ProductPrice = styled.span`
    color: ${props => props.theme.black};
    font-size: 1.1rem;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 6px;
`;

export const CartButton = styled.button`
    width: 100%;
    min-height: 44px;
    background-color: ${(props) => props.theme.purple};
    border-radius: 8px;
    border: none;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all ease-in 0.1s;
    &:hover {
        filter: brightness(0.9);
    }
    svg {
        fill: ${(props) => props.theme.white};
    }
`;