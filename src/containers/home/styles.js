import styled from "styled-components";

import BackgroundTransparent from "../../assets/background-transparent.svg";

export const Container = styled.div`
    width: 100%;
    background-image: url(${BackgroundTransparent});
    background-size: cover;
    background-color: ${props => props.theme.secondWhite};
`;

export const WelcomeDiv = styled.div`
    display: flex;
    height: fit-content;
    width: 100%;
    flex-direction: row-reverse;
    img {
        width: 100%;
    }
    h1 {
        font-family: Road Rage, 'Poppins';
        font-weight: 400;
        font-size: 100px;
        color: ${props => props.theme.white};
        position: absolute;
        margin: 20px 20px;
        z-index: 1;
    }
`;