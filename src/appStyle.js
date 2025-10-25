import styled from 'styled-components';

export const AppWrap = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background-color: ${({ $darkMode }) => $darkMode ? "black" : "rgb(250 251 253)"};
`;

export const AppContainer = styled.div`
    display:flex;
    flex-direction: column;
    width: 1200px;
    height: 326px;
    background-color: ${({ $darkMode }) => $darkMode ? "#111" : "#ffffff"};
    border-radius: 32px;
    box-shadow: 0 4px 106px rgba(0, 0, 0, 0.1);
    padding: 30px;
  `

export const SectionsWrap = styled.div`
    display: flex;
    width: 100%;
    height: 55px;
    border: 1px solid #dddddd;
    border-radius: 50px;
    justify-content: space-between;
    padding: 8px;
  `;

export const Section = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 270px;
    background-color: ${({ $active, $primary }) => $active ? "#f7f9fa" : ($primary ? "rgb(49, 63, 91)" : "transparent")};
    border-radius: 50px;
    gap: 10px;
    p{
        font-size: 13px;
        font-family: Arial, Helvetica, sans-serif;
        font-weight: 500;   
        color: ${props => props.$primary ? "#ffffff" : "rgb(49, 63, 91)"};
    }
  `

export const Icon = styled.img`
    width: 15px;
    height: 15px;`

export const InputsWrap = styled.div`
    display: flex;
    width: 100%;
    justify-content: space-between;
    margin-top: 30px;
`

export const InputBox = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 375px;
    height: 90px;
    border: ${({ $clicked }) => $clicked ? "1px solid dodgerblue" : "1px solid #e5e7eb"};
    border-radius: 10px;
    background-color: ${({ $active, $darkMode }) =>
        $active
            ? "#f7f9fa" :
            $darkMode ?
                "transparent" :
                "#ffffff"};
    ${({ $darkMode }) =>
        $darkMode &&
        ` 
        &:hover {               
        background-color: black;
        }
`}
            
    padding: 12px 14px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);

    label{
        display: block;
        font-size: 14px;
        font-family: Arial, Helvetica, sans-serif;
        color: #6b7280;
    }

    input{
        width: 100%;
        border: none;
        outline: none;
        background-color: transparent;
        font-size: 30px;
        font-weight: 500;
        color: ${({ $darkMode }) => ($darkMode ? "white" : "#111")};
        letter-spacing: 0.2px;
        }

        input::placeholder{
            color: #a0a8ba;
            font-size: 22px;
        }
`

export const InputLine = styled.div`
    display: flex;
    align-items:center;
    gap: 5px;`

export const Flag = styled.img`
    width: 25px;
    height: 25px;
    object-fit: cover;
    border-radius: 50px;
    border: 1px solid #ddd;
    `

export const FooterWrap = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 40px;   
`

export const SwitchCon = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;`

export const Label = styled.label`
        font-size: 14px;
        font-family: Arial, Helvetica, sans-serif;
        color: #6b7280;`

export const FooterBtn = styled.button`
    width: 250px;
    height: 45px;
    border: none;
    border-radius: 8px;
    background-color: blue;
    color: #fff;
    font-size: 16px;
    font-family: Arial, Helvetica, sans-serif;
    cursor: pointer;
`