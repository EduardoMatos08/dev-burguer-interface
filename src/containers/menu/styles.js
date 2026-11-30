import styled from "styled-components";
import { Link } from "react-router-dom";

import MenuBackground from "../../assets/menu-background.svg";
import BackgroundTransparent from "../../assets/background-transparent.svg";

export const Container = styled.div`
    width: 100%;
    height: max-content;
    background-size: contain;
    background-image: url(${BackgroundTransparent});
    background-color: ${props => props.theme.secondWhite};
`;

export const Banner = styled.div`
    background-color: ${props => props.theme.mainBlack};
    padding: 2% 25%;
    background-image: url(${MenuBackground});
    background-size: cover;
    color: ${props => props.theme.white};
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    height: 415px;
    h1 {
        font-family: "Road Rage";
        font-size: 96.26px;
        text-align: center;
        line-height: 85%;
    }
    span {
        font-size: 19.11px;
        font-family: "Poppins";
    }
`;

export const CategoryMenu = styled.div`
    height: 50%;
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    padding: 30px 0;
    background-color: ${props => props.theme.mainBlack};
    border-top: solid 2px ${props => props.theme.secondGray};
`;

export const CategoryButton = styled(Link)`
    background-color: ${(props) => (props.$isActive ? props.theme.secondDarkPurple : props.theme.black)};
    padding: 10px 20px;
    border-radius: 30px;
    color: ${(props) => props.theme.white};
    font-size: 18px;
    font-weight: 400;
    text-decoration: ${(props) => (props.$isActive ? "underline 2px" : "none")};
`;

export const ProductsByCategoryContainer = styled.div`
    display: grid;
    justify-items: center;
    grid-auto-flow: row;
    align-content: start;
    justify-content: center;
    grid-template-columns: repeat(4, 1fr);
    grid-column-gap: 20px;
    grid-row-gap: 10px;
    padding: 2% 5%;
`;
