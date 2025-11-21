import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  background-color: white;

  @media screen and (min-width: 900px) {
    grid-column: 2 / 3;
    grid-row: 10 / 14;
  }
`;

const TitleStyle = styled.p`
  font-size: 40px;
  color: black;
  margin-bottom: 0.8rem;

  @media screen and (min-width: 900px) {
    font-weight: 500;
    font-size: 44px;
    margin-bottom: 0.3rem;
  }
`;

const SubTextStyle = styled.p`
  font-size: 16px;
  margin-bottom: 1rem;

  @media screen and (min-width: 900px) {
    margin-bottom: 0.5rem;
  }
`;

const ImageContainer = styled.div`
  width: 60%;
  img {
    width: 100%;
    object-fit: contain;
  }
  @media screen and (min-width: 900px) {
    width: 90%;
  }
`;
const GrowthCard = () => {
  return (
    <WrapperStyle>
      <TitleStyle>&gt;56%</TitleStyle>
      <SubTextStyle>faster audience growth</SubTextStyle>
      <ImageContainer>
        <img
          src="/images/illustration-audience-growth.webp"
          alt="audience-growth"
        />
      </ImageContainer>
    </WrapperStyle>
  );
};

export default GrowthCard;
