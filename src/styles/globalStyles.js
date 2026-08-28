import { ToastContainer, toast } from "react-toastify";
import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        outline: none;
        font-family: "Poppins", sans-serif;
        font-weight: 400;
    }

    html {
        height: 100%;
        width: 100%;
    }

    body{
        height: 100%;
        width: 100%;
    }

    #root {
        height: 100%;
        width: 100%;
    }

    button {
        cursor: pointer;
    }

    a {
        cursor: pointer;
    }
`;

export default GlobalStyles;
