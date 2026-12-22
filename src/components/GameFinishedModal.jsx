function GameFinishedModal({
  message = null,
  newGameButtonIsDisabled,
  onNewDeck = null,
}) {
  return (
    <div className="modal game-finished-modal">
      <p className="p game-finished-modal__p">{message}</p>

      <button
        className="button game-finished-modal__button"
        disabled={newGameButtonIsDisabled}
        onClick={onNewDeck}
      >
        New Game
      </button>
    </div>
  );
}

export default GameFinishedModal;
