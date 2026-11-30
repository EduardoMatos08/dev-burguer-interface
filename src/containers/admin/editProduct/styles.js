import styled from "styled-components";
import ReactSelect from "react-select";

export const PageTitle = styled.h2`
    font-size: 20px;
    color: ${(props) => props.theme.darkGray};
    span {
        color: ${(props) => props.theme.black};
    }
`;

export const ActivitySection = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const NewProductForm = styled.form`
    box-shadow: 0px 0px 11px 0px #00000080;
    width: 30%;
    height: 100%;
    padding: 2%;
    margin: 3.5%;
    background-color: ${(props) => props.theme.black};
    border-radius: 10px;
    display: flex;
    justify-content: space-around;
    flex-direction: column;
`;

export const InputsSection = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: stretch;
`;

export const Label = styled.label`
    font-weight: 400;
    font-size: 18px;
    margin: 10px 0;
    color: ${(props) => props.theme.white};
    span {
        font-size: 15px;
        color: ${(props) => props.theme.lightGray};
    }
`;

export const Input = styled.input`
    height: 50px;
    border: none;
    border-radius: 5px;
    padding: 2%;
    font-size: 17px;
    font-weight: 400;
    appearance: textfield;
    &::-webkit-inner-spin-button,
    &::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }
`;

export const LabelUpload = styled.label`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 50px;
    font-size: 17px;
    font-weight: 400;
    margin-top: 20px;
    border: 1px dashed ${(props) => props.theme.white};
    border-radius: 5px;
    text-align: center;
    color: ${(props) => props.theme.white};
    cursor: pointer;
    input {
        display: none;
    }
`;
export const CategorySelect = styled(ReactSelect)`
    option {}
`;

export const SubmitButton = styled.button`
    margin-top: 20%;
    width: 100%;
    height: 50px;
    border: none;
    border-radius: 5px;
    font-size: 17px;
    font-weight: 400;
    background-color: ${(props) => props.theme.purple};
    color: ${(props) => props.theme.white};
    transition: all 0.1s ease-in-out;
    &:hover {
        background-color: ${(props) => props.theme.secondDarkPurple};
    }
    &:active {
        background-color: ${(props) => props.theme.darkPurple};
    }
`;

export const ErrorMessage = styled.p`
    margin: 5px 0;
    color: ${(props) => props.theme.red};
`;

//
export const SwitchContainer = styled.div`
    display: flex;
    align-items: center;
    flex-direction: row;
    justify-content: flex-start;
`;

export const SwitchButton = styled.button`
    position: relative;
    display: inline-flex;
    align-items: center;
    height: 32px;
    width: 56px;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    transition: background-color 0.3s ease;
    background-color: ${(props) =>
			props.$active ? props.theme.green : props.theme.lightGray};
`;

export const Handle = styled.span`
    display: inline-block;
    height: 24px;
    width: 24px;
    border-radius: 50%;
    background-color: ${(props) => props.theme.white};
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
    transform: ${(props) =>
			props.$active ? "translateX(28px)" : "translateX(4px)"};
`;

export const SwitchLabel = styled.span`
    margin-left: 8px;
    font-size: 14px;
    font-weight: bold;
    color: ${(props) => props.theme.white};
`;
