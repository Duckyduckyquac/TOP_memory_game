import { useGameCards } from "../hooks/useGameCards";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";

import CardTray from "./CardTray";
import ScoreCard from "./ScoreCard";

import GameFinishedModal from "./GameFinishedModal";
import NAME_CONSTANTS from "../nameConstants";

import "../styles/main.css";
import "../styles/App.css";
import "../styles/CardTray.css";
import "../styles/AppHeader.css";
import "../styles/ActionButtons.css";
import "../styles/button.css";
import '../styles/ScoreCard.css';
import '../styles/AppFooter.css';
import '../styles/AppGameCard.css';
import '../styles/GameFinishedModal.css'

function App() {
  const {
    gameCards,
    gameIsFinished,
    currentScore,
    highestScore,
    newGameButtonIsDisabled,
    handleResetAllTimeHighestScore,
    handleNewDeck,
    handleGameCardSelected,
  } = useGameCards();

  let modalContent = null;
  if (gameIsFinished.status === true) {
    switch (gameIsFinished.characteristic) {
      case NAME_CONSTANTS.GAME_END_CHARACTERISTICS.EMPTY: {
        break;
      }
      case NAME_CONSTANTS.GAME_END_CHARACTERISTICS.LOSE: {
        modalContent = (
          <GameFinishedModal
            newGameButtonIsDisabled={newGameButtonIsDisabled}
            message={`The player lost with a current score of ${currentScore}`}
            onNewDeck={handleNewDeck}
          />
        );
        break;
      }
      case NAME_CONSTANTS.GAME_END_CHARACTERISTICS.WIN: {
        modalContent = (
          <GameFinishedModal
            newGameButtonIsDisabled={newGameButtonIsDisabled}
            message={`The player won!`}
            onNewDeck={handleNewDeck}
          />
        );
        break;
      }
    }
  }

  return (
    <div className="app">
      <AppHeader
        newGameButtonIsDisabled={newGameButtonIsDisabled}
        onNewDeck={handleNewDeck}
        onResetAllTimeHighestScore={handleResetAllTimeHighestScore}
      />

      {modalContent}

      <ScoreCard currentScore={currentScore} highestScore={highestScore} />

      <CardTray
        newGameButtonIsDisabled={newGameButtonIsDisabled}
        gameCards={gameCards}
        onGameCardSelected={handleGameCardSelected}
      />

      <AppFooter />
    </div>
  );
}

export default App;
