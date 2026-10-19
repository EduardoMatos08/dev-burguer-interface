import styled from "styled-components";

export const FooterDiv = styled.div`
    height: 6vh;
    width: 100%;
    background-color: ${props => props.theme.darkPurple};
    display: flex;
    align-items: center;
    justify-content: center;
    bottom: 0;
    p {
        color: ${props => props.theme.white};
        font-size: 17px;
    }
`;
