import styled from "styled-components";

export const Container = styled.div`
    min-height: 50%;
    width: 60%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-radius: 25px;
    background-color: ${(props) => props.theme.white};

    box-shadow: #00000038 0px 0px 10px 5px;
    a {
        text-align: right;
        padding: 20px;
        box-shadow: ${(props) => props.theme.white}fff 0px -13px 10px 0px;
        color: ${(props) => props.theme.darkPurple};
        &:active{
            color: ${(props) => props.theme.darkPurple};
        }
    }
`;

export const LeftActiveArea = styled.div`
    height: 100%;
    width: 100%;
    overflow: auto;
    scroll-behavior: smooth;
    border-radius: 25px;
    h2 {
        height: 100%;
        width: 100%;
        text-align: center;
        align-content: center;
    }
`;

export const CartTable = styled.table`
    max-height: 90%;
    border-collapse: collapse;
    width: 100%;
`;

export const TableHead = styled.thead`
    background-color: ${(props) => props.theme.darkGray};
    color: ${(props) => props.theme.white};
    border: none;
    height: 50px;
    th {
        border: none;
        font-size: 17px;
    }
    #items {
        width: 50%;
    }
    #items-quantity {
        width: 20%;
    }
    .items-info {
        width: 15%;
    }
`;

export const TableBody = styled.tbody`
    font-size: 17px;
    td {
        text-align: center;
        p {
            text-align: center;
        }
    }
`;

export const TableRow = styled.tr`
    img {
        max-height: 80%;
        border-radius: 10px;
        background-color: ${(props) => props.theme.secondWhite};
        padding: 6px;
        box-shadow: #00000030 0px 0px 5px 3px;
    }
    .product-identity {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        padding-left: 10%;
        height: 17vh;
        gap: 30px;
    }
    .product-quantity {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        p {
            margin: 0 20px;
        }
    }
`;

export const ButtonQuantity = styled.button`
    width: 30px;
    height: 30px;
    border: none;
    color: ${(props) => props.theme.white};
    background-color: ${(props) => props.theme.purple};
    border-radius: 5px;
    font-size: 16px;
    font-weight: 500;
`;
