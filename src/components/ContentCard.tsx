import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  background-color: var(--col-yellow);

  @media screen and (min-width: 900px) {
    grid-column: 1/2;
    grid-row: 7 / 14;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
  }
`;

const TitleStyle = styled.p`
  font-size: 24px;
  margin-bottom: 1rem;
  font-weight: 700;

  @media screen and (min-width: 900px) {
    font-weight: 500;
    line-height: 1;
    font-size: 26px;
  }
`;

const ImageContainer = styled.div`
  width: 70%;
  img {
    width: 100%;
    object-fit: contain;
  }
  @media screen and (min-width: 900px) {
    width: 110%;
  }
`;
const ContentCard = () => {
  return (
    <WrapperStyle>
      <TitleStyle>Write your content using AI.</TitleStyle>

      <ImageContainer>
        <img src="/images/illustration-ai-content.webp" alt="ai-content" />
      </ImageContainer>
    </WrapperStyle>
  );
};

export default ContentCard;
