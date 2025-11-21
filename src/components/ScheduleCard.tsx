import styled from "styled-components";
import { CardStyle } from "../styles/shared";

const WrapperStyle = styled(CardStyle)`
  background-color: var(--col-yellow);
  padding-right: 7rem;
  padding-bottom: 0;

  @media screen and (min-width: 786px) {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  @media screen and (min-width: 900px) {
    grid-column: 3 / 4;
    grid-row: 6 / 10;
    padding-right: 1rem;
  }
`;

const TextStyle = styled.p`
  font-weight: 700;
  font-size: 1.5rem;
  margin-bottom: 1rem;

  @media screen and (min-width: 786px) {
    font-size: 2rem;
  }

  @media screen and (min-width: 900px) {
    font-size: 1.2rem;
    font-weight: 500;
    line-height: 1;
  }
`;

const ImageWrapper = styled.div`
  img {
    width: 100%;
    object-fit: cover;
    object-position: bottom;
  }
`;

const ScheduleCard = () => {
  return (
    <WrapperStyle>
      <TextStyle>Maintain a consistent posting schedule.</TextStyle>
      <ImageWrapper>
        <img
          alt="schedule"
          src="/images/illustration-consistent-schedule.webp"
        />
      </ImageWrapper>
    </WrapperStyle>
  );
};

export default ScheduleCard;
