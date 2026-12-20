// nameConstants.js

const NAME_CONSTANTS = {
  BASE_URL: "https://pokeapi.co/api/v2/pokemon/",
  FILTERED_POKEMON_OBJECT_KEYS: {
    POKEMON_ID: "pokemonId",
    POKEMON_NAME: "pokemonName",
    POKEMON_FRONT_SPRITE: "pokemonFrontSprite",
  },
  POKEMON_ID: {
    MINIMUM_ID: 1,
    MAXIMUM_ID: 1025,
  },
  NUMBER_OF_GAME_CARDS: 10,
  GAME_END_CHARACTERISTICS: {
    WIN: "win",
    LOSE: "lose",
    EMPTY: null,
  },
};

export default NAME_CONSTANTS;
