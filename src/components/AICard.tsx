import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  background-color: var(--col-purple);
  text-align: center;

  @media screen and (min-width: 900px) {
    grid-column: 2 / 4;
    grid-row: 1 / 6;
    align-content: center;
  }
`;

const TitleStyle = styled.p`
  font-size: 36px;
  color: white;
  line-height: 1;
  margin-bottom: 1.5rem;

  span {
    color: var(--col-yellow);
  }

  @media screen and (min-width: 900px) {
    font-size: 46px;
  }
`;

const StarWrapperStyle = styled.div`
  width: 60%;
  margin: 0 auto;
  margin-bottom: 2px;
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media screen and (min-width: 900px) {
    width: 40%;
  }
`;

const SubTextStyle = styled.p`
  color: var(--col-purple-light);
  font-size: 16px;
`;

const AICard = () => {
  return (
    <WrapperStyle>
      <TitleStyle>
        Social Media <span>10x</span> <i>Faster</i> with AI
      </TitleStyle>

      <StarWrapperStyle>
        <img alt="star-rating" src="/images/illustration-five-stars.webp" />
      </StarWrapperStyle>

      <SubTextStyle>Over 4,000 5-star review</SubTextStyle>
    </WrapperStyle>
  );
};

export default AICard;
