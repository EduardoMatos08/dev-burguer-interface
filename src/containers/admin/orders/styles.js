import styled from "styled-components";

export const PageTitle = styled.h2`
    font-size: 20px;
    color: ${(props) => props.theme.darkGray};
    span {
        color: ${(props) => props.theme.black};
    }
`;

export const ActivitySection = styled.section`
    margin: 70px 0;
    display: flex;
    justify-content: center;
`;

export const FilterButtons = styled.div`
    display: flex;
    justify-content: center;
    gap: 50px;
`;

export const FilterButton = styled.button`
    height: 50px;
    padding: 0 35px;
    text-decoration: ${({ $isActive, theme }) =>
			$isActive ? `underline 2px ${theme.purple}` : "none"};
    font-weight: ${({ $isActive }) => ($isActive ? "500" : "400")};
    border: none;
    background: transparent;
    color: ${({ $isActive, theme }) =>
			$isActive ? theme.purple : theme.darkGray};
    cursor: pointer;
    font-size: 20px;
`;

