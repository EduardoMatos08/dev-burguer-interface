import styled from "styled-components";

export const Container = styled.div`
    display: grid;
    grid-template-columns: minmax(220px, 280px) 1fr;
    height: 94vh;

    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        background-color: ${(props) => props.theme.lightGray};
        overflow-y: auto;
        padding: 40px;
        section {
            width: 100%;
        }
    }
`;
