import styled from "styled-components";

export const ContainerButton = styled.button`
    font-family: "Road Rage";
    font-weight: 400;
    font-size: 30px;
    width: 350px;
    height: 57px;
    border-radius: 5px;
    background-color: ${props => props.theme.purple};
    background-image: none;
    color: ${props => props.theme.white};
    border: none;
    transition: all ease-in-out 0.1s;
    &:hover {
        background-color: ${props => props.theme.secondDarkPurple};
        background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='5' ry='5' stroke='white' stroke-width='3' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
    }
    &:active {
        background-color: ${props => props.theme.darkPurple};
    }
`;
