import { useEffect, useState } from "react";
import shuffle from "lodash/shuffle";
import * as orchestrator from "../api/orchestrator";

function useGameCards() {
  const [gameCards, setGameCards] = useState([]);
  const [gameIsFinished, setGameIsFinished] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [allTimeHighestScore, setAllTimeHighestScore] = useState(0);

  useEffect(function () {
    handleNewDeck();
  }, []);

  // exposed functions
    function resetAllTimeHighestScore(){
    setAllTimeHighestScore(0);
    return;
  }

  async function handleNewDeck() {
    let newGameCards = await orchestrator.initializeGameCards();
    if (newGameCards === null || newGameCards === undefined) {
      return;
    }
    _resetScore();
    setGameCards(newGameCards);
    setGameIsFinished(false);
  }

  function handleGameCardSelected(uuidToUpdate = null) {
    if (gameIsFinished) {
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
      setGameIsFinished(true);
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
      setGameIsFinished(true);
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
    if (newScore > allTimeHighestScore) {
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
    allTimeHighestScore,
    resetAllTimeHighestScore,
    handleNewDeck,
    handleGameCardSelected,
  };
}

export { useGameCards };
