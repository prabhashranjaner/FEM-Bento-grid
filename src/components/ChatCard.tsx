import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  text-align: center;
  background-color: var(--col-purple-light);

  @media screen and (min-width: 900px) {
    grid-column: 4 / 5;
    grid-row: 1 / 10;
    text-align: left;
    padding-right: 0;
  }
`;

const TextStyle = styled.p`
  font-weight: 700;
  margin-bottom: 1rem;
  @media screen and (min-width: 786px) {
    font-size: 2rem;
  }

  @media screen and (min-width: 900px) {
    font-size: 22px;
    line-height: 1;
    font-weight: 500;
  }
`;

const ImageContainerStyle = styled.div`
  margin-bottom: 1rem;
  height: 200px;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media screen and (min-width: 786px) {
    width: 250px;
  }
`;

const SubTextStyle = styled.p`
  font-size: 16px;
  @media screen and (min-width: 786px) {
    font-size: 1.1rem;
  }

  @media screen and (min-width: 786px) {
    font-size: 16px;
    padding-right: 1rem;
  }
`;
const ChatCard = () => {
  return (
    <WrapperStyle>
      <TextStyle>Schedule to social media.</TextStyle>

      <ImageContainerStyle>
        <img src="/images/illustration-schedule-posts.webp" alt="chart" />
      </ImageContainerStyle>
      <SubTextStyle>
        Optimize post timings to publish content at the perfect tiime for your
        audience.
      </SubTextStyle>
    </WrapperStyle>
  );
};

export default ChatCard;
