import { useEffect, useState } from "react";
import shuffle from "lodash/shuffle";
import * as orchestrator from "../api/orchestrator";
import NAME_CONSTANTS from "../nameConstants";

function useGameCards() {
  const [gameCards, setGameCards] = useState([]);
  const [gameIsFinished, setGameIsFinished] = useState({
    status: false,
    characteristic: null,
  });
  const [currentScore, setCurrentScore] = useState(0);
  const [highestScore, setAllTimeHighestScore] = useState(0);

  const [newGameButtonIsDisabled, setNewGameButtonIsDisabled] = useState(false);

  useEffect(function () {
    handleNewDeck();
  }, []);

  // exposed functions
  function handleResetAllTimeHighestScore() {
    setAllTimeHighestScore(0);
    return;
  }

  async function handleNewDeck() {
    setNewGameButtonIsDisabled(true);
    let newGameCards = await orchestrator.initializeGameCards();
    if (newGameCards === null || newGameCards === undefined) {
      setNewGameButtonIsDisabled(false);
      return;
    }

    setNewGameButtonIsDisabled(false);

    _resetScore();
    setGameCards(newGameCards);

    let gameFinishedObject = {
      status: false,
      characteristic: NAME_CONSTANTS.GAME_END_CHARACTERISTICS.EMPTY,
    };

    setGameIsFinished(gameFinishedObject);
  }

  function handleGameCardSelected(uuidToUpdate = null) {
    if (gameIsFinished.status == true) {
      return;
    }

    if (uuidToUpdate === null || uuidToUpdate === undefined) {
      return;
    }

    let indexOfTargetedCard = _findIndexByUuid(uuidToUpdate);

    if (indexOfTargetedCard === null || indexOfTargetedCard === undefined) {
      return;
    }

    let targetedCard = gameCards[indexOfTargetedCard];

    if (_hasLoseCondition(targetedCard)) {
      let gameFinishedObject = {
        status: true,
        characteristic: NAME_CONSTANTS.GAME_END_CHARACTERISTICS.LOSE,
      };
      setGameIsFinished(gameFinishedObject);

      return;
    }

    let updatedGameCard = targetedCard.markAsSelected();
    let gameCardsBeforeTargetIndex = gameCards.slice(0, indexOfTargetedCard);
    let gameCardsAfterTargetIndex = gameCards.slice(indexOfTargetedCard + 1);
    let updatedGameCards = [
      ...gameCardsBeforeTargetIndex,
      updatedGameCard,
      ...gameCardsAfterTargetIndex,
    ];
    let shuffledGameCards = _shuffleDeck(updatedGameCards);
    setGameCards(shuffledGameCards);

    let newScore = currentScore + 1;

    if (_hasWinCondition(newScore)) {
      let gameFinishedObject = {
        status: true,
        characteristic: NAME_CONSTANTS.GAME_END_CHARACTERISTICS.WIN,
      };
      setGameIsFinished(gameFinishedObject);
    }

    _updateScore(newScore);
    _updateAllTimeHighestScore(newScore);
    return;
  }

  // helpers

  function _hasWinCondition(newScore) {
    if (gameCards.length > 0 && newScore === gameCards.length) {
      return true;
    }
    return false;
  }

  function _hasLoseCondition(targetedCard) {
    if (targetedCard.isSelected === true) {
      return true;
    }
    return false;
  }

  function _shuffleDeck(deckToShuffle) {
    if (deckToShuffle === null || deckToShuffle === undefined) {
      return;
    }

    let shuffledGameCards = shuffle(deckToShuffle);
    return shuffledGameCards;
  }

  function _findIndexByUuid(uuidToFind) {
    for (let i = 0; i <= gameCards.length - 1; i++) {
      let gameCard = gameCards[i];
      if (gameCard.uuid !== uuidToFind) {
        continue;
      }
      return i;
    }
    return undefined;
  }

  function _updateAllTimeHighestScore(newScore) {
    if (newScore > highestScore) {
      setAllTimeHighestScore(newScore);
    }
    return;
  }

  function _resetScore() {
    setCurrentScore(0);
    return;
  }

  function _updateScore(newScore) {
    if (currentScore === null || currentScore === undefined) {
      return;
    }
    if (currentScore >= 0) {
      let updatedScore = newScore;
      setCurrentScore(updatedScore);
    }
    return;
  }

  return {
    gameCards,
    gameIsFinished,
    currentScore,
    highestScore,
    newGameButtonIsDisabled,
    handleResetAllTimeHighestScore,
    handleNewDeck,
    handleGameCardSelected,
  };
}

export { useGameCards };
