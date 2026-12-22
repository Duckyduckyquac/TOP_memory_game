function AppGameCard({
  newGameButtonIsDisabled,
  gameCard,
  onGameCardSelected,
}) {
  return (
    <button
      className="app-game-card"
      onClick={() => {
        onGameCardSelected(gameCard.uuid);
      }}
      disabled={newGameButtonIsDisabled}
    >
      <img
        className="img app-game-card__img"
        src={gameCard.imageUrl}
        alt={`image of ${gameCard.pokemonName}`}
      />
      <h2 className="h2 app-game-card__h2">{gameCard.pokemonName}</h2>
      <span className="span app-game-card__span">{gameCard.pokemonId}</span>
    </button>
  );
}

export default AppGameCard;
