import styled from "styled-components";

// Source
import BackgroundGray from "../../assets/background-gray.svg";
import BackgroundTransparent from "../../assets/background-transparent.svg";

export const Container = styled.div`
    height: 100%;
    width: 100%;
    background-image: url(${BackgroundTransparent});
    background-size: cover;
    background-color: ${props => props.theme.secondWhite};
`;

export const TopDiv = styled.div`
    height: 20vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-image: url(${BackgroundGray});
    background-size: cover;
    img {
        height: 80%;
    }
`;

export const BottomDiv = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-direction: column;
    margin: 30px 0 120px 0;
    gap: 50px;
    height: 80vh;
    h1 {
        color: ${props => props.theme.green};
        font-weight: 800;
        font-size: 32px;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    hr {
        width: 40%;
        height: 3px;
        background-color: ${props => props.theme.purple};
        border: none;
    }
`;

export const ActivityArea = styled.div`
    display: flex;
    width: 100%;
    flex-direction: row;
    justify-content: space-around;
    height: 70%;
`;