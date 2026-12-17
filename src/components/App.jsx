import { useGameCards } from "../hooks/useGameCards";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";

import CardTray from "./CardTray";
import ScoreCard from "./ScoreCard";
import ActionButtons from "./ActionButtons";

import GameFinishedModal from "./GameFinishedModal";

function App() {
  const {
    gameCards,
    gameIsFinished,
    currentScore,
    allTimeHighestScore,
    resetAllTimeHighestScore,
    handleNewDeck,
    handleGameCardSelected,
  } = useGameCards();

  let modalContent = <></>;
  if (gameIsFinished) {
    modalContent = <GameFinishedModal />;
  }

  return (
    <div className="app">
      <AppHeader />
      <ActionButtons />

      {modalContent}

      <ScoreCard />
      <CardTray />

      <AppFooter />
    </div>
  );
}

export default App;
