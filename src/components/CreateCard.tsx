import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  background-color: var(--col-yellow-light);

  @media screen and (min-width: 900px) {
    grid-column: 1 /2;
    grid-row: 1 / 7;
    align-content: center;
  }
`;

const TitleStyle = styled.p`
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 1.5rem;

  span {
    color: var(--col-purple);
  }

  @media screen and (min-width: 900px) {
    font-weight: 500;
    font-size: 28px;
  }
`;

const ImageContainer = styled.div`
  width: 60%;
  img {
    width: 100%;
    object-fit: contain;
  }

  @media screen and (min-width: 900px) {
    width: 100%;
  }
`;
const CreateCard = () => {
  return (
    <WrapperStyle>
      <TitleStyle>
        Create and schedule content{" "}
        <span>
          <i>quicker.</i>
        </span>
      </TitleStyle>

      <ImageContainer>
        <img src="/images/illustration-create-post.webp" alt="create-post" />
      </ImageContainer>
    </WrapperStyle>
  );
};

export default CreateCard;
