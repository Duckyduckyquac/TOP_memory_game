import AppGameCard from "./AppGameCard";
function CardTray({newGameButtonIsDisabled, gameCards, onGameCardSelected }) {
  let cardsToRender = [];

  for (let i = 0; i <= gameCards.length - 1; i++) {
    let currentGameCardInformation = gameCards[i];

    let cardToRender = (
      <AppGameCard
        key = {currentGameCardInformation.uuid}
        newGameButtonIsDisabled = {newGameButtonIsDisabled}
        gameCard={currentGameCardInformation}
        onGameCardSelected={onGameCardSelected}
      />
    );

    cardsToRender.push(cardToRender);
  }

  return <section className="card-tray">{cardsToRender}</section>;
}

export default CardTray;
