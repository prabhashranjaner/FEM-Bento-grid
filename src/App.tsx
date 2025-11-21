import styled from "styled-components";
import GlobalStyles from "./styles/GlobalStyles";
import AICard from "./components/AICard";
import ManageCard from "./components/ManageCard";
import ScheduleCard from "./components/ScheduleCard";
import ChatCard from "./components/ChatCard";
import GlowCard from "./components/GlowCard";
import GrowthCard from "./components/GrowthCard";
import CreateCard from "./components/CreateCard";
import ContentCard from "./components/ContentCard";

const AppWrapperStyle = styled.div`
  width: 95vw;
  margin: 0 auto;
  margin-top: 2rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media screen and (min-width: 786px) {
    grid-template-columns: 1fr 1fr;
  }

  @media screen and (min-width: 900px) {
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(13, 1fr);

    width: 850px;
    height: 70%;
    margin-top: 0;
  }
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <AppWrapperStyle>
        <AICard />
        <ManageCard />
        <ScheduleCard />
        <ChatCard />
        <GlowCard />
        <GrowthCard />
        <CreateCard />
        <ContentCard />
      </AppWrapperStyle>
    </>
  );
}

export default App;
