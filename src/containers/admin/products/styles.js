import styled from "styled-components";

export const PageTitle = styled.h2`
    font-size: 20px;
    color: ${(props) => props.theme.darkGray};
    span {
        color: ${(props) => props.theme.black};
    }
    margin-bottom: 70px;
`;

export const ProductImage = styled.img`
    max-height: 75px;
`;

export const EditButton = styled.button`
    padding: 10px 10px 7px 10px;
    transition: all 0.1s ease-in-out;
    border: none;
    border-radius: 20px;
    background: ${(props) => props.theme.lightGray};
    &:hover {
        background: ${(props) => props.theme.purple};
        svg {
            fill: ${(props) => props.theme.white};
        }
    }
`;

export const DeleteButton = styled.button`
    padding: 10px 10px 7px 10px;
    transition: all 0.1s ease-in-out;
    border: none;
    border-radius: 20px;
    background: ${(props) => props.theme.lightGray};
    &:hover {
        background: ${(props) => props.theme.red};
        svg {
            fill: ${(props) => props.theme.white};
        }
    }
`;
