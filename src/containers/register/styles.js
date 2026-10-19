import styled from "styled-components";
import { Link as ReactLink } from "react-router-dom";

import BackgroundGray from "../../assets/background-gray.svg";
import BackgroundTransparent from "../../assets/background-transparent.svg";

export const Container = styled.div`
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: ${(props) => props.theme.mainBlack}                                                                                               ;
    display: flex;
    flex-direction: row;
`;

export const DivLeftLogo = styled.div`
    background-image: url(${BackgroundGray});
    background-size: cover;
    width: 50%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const DevBurguerLogo = styled.img`
    height: auto;
    width: 75%;
`;

export const DivRightRegister = styled.div`
    background-image: url(${BackgroundTransparent});
    background-size: cover;
    width: 50%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: ${props => props.theme.white};

    // register link
    p {
        font-family: 'Poppins', sans-serif;
        font-size: 18px;
        font-weight: 700;
        a {
            text-decoration: underline;
            text-align: end;
            width: 100%;
            color: ${props => props.theme.white};
            font-weight: 700;
        }
    }
`;

export const DivRegister = styled.div`
    height: 90%;
    width: 80%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
`;

export const Title = styled.h1`
    text-align: center;
    font-size: 65px;
    font-family: 'Road Rage', sans-serif;
    font-weight: 400;
`;

export const TitleSpan = styled.span`
    color: ${props => props.theme.purple};
    font-family: 'Road Rage', sans-serif;
    font-weight: 400;
`;

export const Form = styled.form`
    margin: 60px 0;
    width: min-content;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

export const InputContainer = styled.div`
    display: flex;
    width: min-content;
    flex-direction: column;
    align-items: start;
    margin-bottom: 15px;

    // label style
    label {
        font-family: "Poppins", sans-serif;
        font-weight: 600;
        font-size: 18px;
    }
    // input style
    input {
        color: ${props => props.theme.secondBlack};
        width: 350px;
        height: 52px;
        border-radius: 5px;
        padding: 10px;
        border: none;
        font-family: "Poppins", sans-serif;
        font-weight: 600;
        font-size: 18px;
        transition: all ease-in-out 0.2s;
        &:focus {
            background-color: ${props => props.theme.lightGray};
        }
    }

    p {
        height: 30px;
        width: auto;
        color: ${props => props.theme.purple};
        font-weight: 600;
        font-size: 18px;
    }
`;

export const Link = styled(ReactLink)`
        text-decoration: underline;
        text-align: end;
        width: 100%;
        color: ${props => props.theme.white};
        font-weight: 700;
`;
