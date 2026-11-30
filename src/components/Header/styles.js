import styled from "styled-components";

export const HeaderBox = styled.header`
    background-color: ${(props) => props.theme.mainBlack};
    position: fixed;
    top: 0;
    height: 9.5%;
    width: 100vw;
    padding: 0.5%;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    z-index: 2;
`;

export const FakeHeaderBox = styled.header`
    background-color: ${(props) => props.theme.mainBlack};
    height: 9.5vh;
    width: 100%;
    padding: 0.5%;
    display: flex;
    flex-direction: row;
    justify-content: space-around;
`;

export const Nav = styled.nav`
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    padding: 0 3%;
`;

export const LeftNav = styled.div`
    width: 30%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
`;

export const DevBurguerLogo = styled.img`
    height: 100%;
    width: auto;
`;

export const PageLinks = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 15px;
    padding: 0 30px;
`;

export const PageLink = styled.a`
    transition: all ease-in-out 0.1s;
    font-weight: 400;
    font-size: 20px;
    line-height: 81%;
    letter-spacing: 0%;
    text-align: center;
    color: ${(props) => props.theme.purple};
    color: ${(props) => (props.$isActive ? (props) => props.theme.purple : (props) => props.theme.darkWhite)};
    text-decoration: ${(props) => (props.$isActive ? `underline ${props.theme.purple}` : "none")};
    &:hover {
        color: ${(props) => props.theme.darkPurple};
    }
`;

export const Bar = styled.span`
    text-decoration: none;
    color: ${(props) => props.theme.darkGray};
    font-size: 35px;
    font-weight: 100;
`;

export const RightNav = styled.div`
    width: 30%;
    display: flex;
    align-items: center;
    flex-direction: row;
    justify-content: space-around;
`;

export const UserDiv = styled.div`
    display: flex;
    flex-direction: row;
    gap: 20px;
    height: 100%;
    align-items: center;

    svg {
        fill: ${(props) => props.theme.white};
        font-size: 32px;
    }
`;

export const UserInfos = styled.div`
    p {
        color: ${(props) => props.theme.white};
        font-size: 20px;
        span {
            color: ${(props) => props.theme.purple};
            font-size: 20px;
        }
    }
    button {
        border: none;
        background: none;
        color: ${(props) => props.theme.red};
        font-size: 20px;
        font-weight: 600;
    }
`;

export const CartNotificationDiv = styled.div`
    height: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 15px;
    svg {
        font-size: 32px;
        fill: ${(props) => props.theme.white};
    }
    span {
        color: ${(props) => props.theme.white};
        background-color: ${(props) => props.theme.orange};
        font-weight: 500;
        font-size: 15px;
        min-height: 25px;
        border-radius: 100%;
        border: ${(props) => props.theme.mainBlack} solid 3px;
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 0 35px 14px;
        aspect-ratio: 1 / 1;
    }
    p {
        color: ${(props) => props.theme.white};
        font-size: 20px;
    }
`;
