class GameCard {
  /**
   *
   * @param {String} uuid
   * @param {String} imageUrl
   * @param {Boolean} isSelected
   */
  constructor(uuid, pokemonName, pokemonId, imageUrl, isSelected = false) {
    this.uuid = uuid;
    this.pokemonName = pokemonName;
    this.pokemonId = pokemonId;
    this.imageUrl = imageUrl;
    this.isSelected = isSelected;
  }

  markAsSelected() {
    return new GameCard(
      this.uuid,
      this.pokemonName,
      this.pokemonId,
      this.imageUrl,
      true,
    );
  }

  markAsUnselected() {
    return new GameCard(
      this.uuid,
      this.pokemonName,
      this.pokemonId,
      this.imageUrl,
      false,
    );
  }
}

export default GameCard;
