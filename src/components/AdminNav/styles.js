import { styled } from "styled-components";

export const Container = styled.div`
    background-color: ${(props) => props.theme.black};
    display: flex;
    flex-direction: column;
    align-items: center;
    img {
        margin: 55px 0;
        width: 60%;
        height: auto;
    }
`;

export const ButtonsDiv = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    width: 100%;
    height: 100%;
`;

export const TopLinks = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

export const SubLinks = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
`;

export const Liks = styled.a`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 20px;
    padding: 20px;
    background-color: ${(props) => (props.$isActive ? props.theme.purple : props.theme.black)};
    color: ${(props) => props.theme.white};
    text-decoration: none;
    height: 80px;
    width: 100%;
    font-size: 20px;
    border-bottom: solid 3px ${(props) => props.theme.black};
    img {
        width: 25px;
    }
    &:hover {
        background-color: ${(props) => props.theme.purple};
    }
`;

export const ProductMenuButton = styled.button`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 20px;
    padding: 20px;
    background-color: ${(props) => (props.$isActive ? props.theme.purple : props.theme.black)};
    color: ${(props) => props.theme.white};
    text-decoration: none;
    height: 80px;
    width: 100%;
    font-size: 20px;
    border: none;
    border-bottom: solid 3px ${(props) => props.theme.black};
    cursor: pointer;
    text-align: left;
    img {
        width: 25px;
    }
    #simple-arrow {
        width: 10px;
        margin-left: auto;
        transform: ${(props) => (props.$isOpen ? "rotate(180deg)" : "rotate(0deg)")};
        transition: transform 0.2s ease;
    }
    &:hover {
        background-color: ${(props) => props.theme.purple};
    }
`;

export const Signout = styled.a`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 20px;
    padding: 20px;
    background-color: ${(props) => props.theme.black};
    color: ${(props) => props.theme.white};
    text-decoration: none;
    height: 80px;
    width: 100%;
    font-size: 20px;
    img {
        width: 25px;
    }
    &:hover {
        background-color: ${(props) => props.theme.red};
    }
`;
