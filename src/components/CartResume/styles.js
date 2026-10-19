import styled from "styled-components";

export const Container = styled.div`
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
`;

export const ResumeContainer = styled.div`
    width: 100%;
    height: 80%;
    background-color: ${props => props.theme.white};
    border-radius: 25px;
    overflow: hidden;
    h2 {
        background-color: ${props => props.theme.darkGray};
        color: ${props => props.theme.white};
        border: none;
        height: 50px;
        text-align: center;
        align-content: center;
        font-size: 17px;
    }
`;

export const Resume = styled.div`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: space-between;
    height: stretch;
    padding: 15% 0 20% 0;
    h2 {
        color: ${props => props.theme.black};
        background-color: ${props => props.theme.white};
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
        padding: 0 30px;
        font-size: 20px;
    }
`;

export const TopResume = styled.div`
    p {
        font-size: 18px;
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
        padding: 0 30px;
        color: ${props => props.theme.darkGray};
    }
`;
