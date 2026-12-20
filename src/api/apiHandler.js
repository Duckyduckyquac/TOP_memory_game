// apiHandler.js
import NAME_CONSTANTS from "../nameConstants.js";
async function retrievePokemonInformation(pokemonId) {
  const options = { method: "GET" };
  const baseUrl = NAME_CONSTANTS.BASE_URL;
  const retrievalUrl = baseUrl + `${pokemonId}/`;

  try {
    let response = await fetch(retrievalUrl, options);
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }
    let pokemonInformation = await response.json();
    return pokemonInformation;
  } catch (error) {
    console.log(`${error} occurred. Unable to retrieve pokemon data`);
    return null;
  }
}

function filterPokemonInformation(pokemonInformation) {
  const filteredPokemonObjectKeys = NAME_CONSTANTS.FILTERED_POKEMON_OBJECT_KEYS;
  let pokemonId = pokemonInformation.id;
  let pokemonName = pokemonInformation.name;
  let pokemonFrontSprite = pokemonInformation.sprites.front_default;

  let filteredPokemonInformation = {
    [filteredPokemonObjectKeys.POKEMON_ID]: pokemonId,
    [filteredPokemonObjectKeys.POKEMON_NAME]: pokemonName,
    [filteredPokemonObjectKeys.POKEMON_FRONT_SPRITE]: pokemonFrontSprite,
  };

  return filteredPokemonInformation;
}

function generateRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

export {
  retrievePokemonInformation,
  filterPokemonInformation,
  generateRandomNumber,
};
