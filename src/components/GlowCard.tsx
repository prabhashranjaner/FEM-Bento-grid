import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  padding-inline: 3rem;
  background-color: var(--col-purple);

  @media screen and (min-width: 900px) {
    grid-column: 3 / 5;
    grid-row: 10 / 14;
    flex-direction: row;
    justify-content: space-between;
    padding: 1rem;
    gap: 0.8rem;
  }
`;

const ImageWrapper = styled.div`
  img {
    width: 100%;
    object-fit: contain;
  }

  @media screen and (min-width: 900px) {
    width: 300px;
  }
`;

const TextStyle = styled.p`
  text-align: center;
  font-size: 20px;
  color: white;
  @media screen and (min-width: 900px) {
    font-size: 26px;
    text-align: left;
    line-height: 1;
  }
`;
const GlowCard = () => {
  return (
    <WrapperStyle>
      <ImageWrapper>
        <img
          src="/images/illustration-grow-followers.webp"
          alt="grow-folloers"
        />
      </ImageWrapper>
      <TextStyle>Grow followers with non-stop content.</TextStyle>
    </WrapperStyle>
  );
};

export default GlowCard;
