import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  background-color: white;

  @media screen and (min-width: 900px) {
    grid-column: 2 / 3;
    grid-row: 6 / 10;
  }
`;

const ImageWrapper = styled.div`
  height: 100px;

  img {
    height: 100%;
    object-fit: contain;
  }

  @media screen and (min-width: 900px) {
    height: 50px;
  }
`;

const TextStyle = styled.p`
  font-weight: 700;
  line-height: 1.2;
  font-size: 1.2rem;
  margin-top: 1rem;
  @media screen and (min-width: 786px) {
    font-size: 1.5rem;
  }

  @media screen and (min-width: 900px) {
    line-height: 1;
    font-weight: 500;
    font-size: 1.2rem;
  }
`;
const ManageCard = () => {
  return (
    <WrapperStyle>
      <ImageWrapper>
        <img
          alt="multiple-platform"
          src="/images/illustration-multiple-platforms.webp"
        />
      </ImageWrapper>

      <TextStyle>Manage multiple accounts and platforms.</TextStyle>
    </WrapperStyle>
  );
};

export default ManageCard;
