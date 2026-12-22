import ActionButtons from "./ActionButtons";
function AppHeader({
  newGameButtonIsDisabled,
  onNewDeck,
  onResetAllTimeHighestScore,
}) {
  return (
    <header className="header app-header">
      <h1 className="h1 app-header__h1">Memory Card Game</h1>
      <p className="p app-header__p">
        Click a card that you have not clicked before. Win by clicking all 10
        cards without any repeats.
      </p>

      <ActionButtons
        newGameButtonIsDisabled={newGameButtonIsDisabled}
        onNewDeck={onNewDeck}
        onResetAllTimeHighestScore={onResetAllTimeHighestScore}
      />
    </header>
  );
}

export default AppHeader;
