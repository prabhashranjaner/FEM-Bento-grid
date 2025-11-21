import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    :root{
        --col-purple:hsl(256, 67%, 59%);
        --col-purple-light:hsl(254, 88%, 90%);

        --col-yellow:hsl(39, 100%, 71%);
        --col-yellow-light:hsl(31, 66%, 93%);

        --col-white:hsl(0, 0%, 100%);
        --col-black:hsl(0, 0%, 7%)
    }

    *,*::after,*::before{
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }

    html{
        font-size: 100%;
    }

    body{
         font-family: "DM Sans", sans-serif;
         font-size: 18px;
         background-color: #f3f3f3;
         min-height: 100vh;
         line-height: 1.2;

          @media screen and (min-width: 900px) {
            height: 100dvh;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
  }
    }

    #root{

          @media screen and (min-width: 900px) {
            height: 100dvh;
            overflow: hidden;
            align-content: center;
  }
    }
`;

export default GlobalStyles;
