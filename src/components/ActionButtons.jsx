function ActionButtons({
  newGameButtonIsDisabled,
  onNewDeck,
  onResetAllTimeHighestScore,
}) {
  return (
    <div className="action-buttons">
      <button
        className="button action-buttons__button"
        onClick={onNewDeck}
        disabled={newGameButtonIsDisabled}
      >
        New Game
      </button>

      <button
        className="button action-buttons__button"
        onClick={onResetAllTimeHighestScore}
      >
        Reset Highest Score
      </button>
    </div>
  );
}

export default ActionButtons;
