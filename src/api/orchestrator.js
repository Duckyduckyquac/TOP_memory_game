//orchestrator.js
import * as apiHandler from "./apiHandler";
import GameCard from "../models/GameCard";
import NAME_CONSTANTS from "../nameConstants";

let {
  retrievePokemonInformation,
  filterPokemonInformation,
  generateRandomNumber,
} = apiHandler;

// exposed function

async function initializeGameCards() {
  let pokemonIdsToRetrieve = generatePokemonIdsToRetrieve();

  let retrievedPokemonInformationEntries =
    await retrievePokemonInformationEntries(pokemonIdsToRetrieve);

  let filteredRetrievedPokemonInformationEntries =
    filterRetrievedPokemonInformationEntries(
      retrievedPokemonInformationEntries,
    );
  let convertedPokemonInformationIntoGameCards =
    convertPokemonInformationToGameCards(
      filteredRetrievedPokemonInformationEntries,
    );

  if (convertedPokemonInformationIntoGameCards === null) {
    return;
  }
  return convertedPokemonInformationIntoGameCards;
}

// helpers

/**
 * @returns {Array<number>} an array of valid pokemonIds that are ready for retrieval
 */
function generatePokemonIdsToRetrieve() {
  let usedPokemonIds = [];

  while (usedPokemonIds.length <= NAME_CONSTANTS.NUMBER_OF_GAME_CARDS - 1) {
    let randomPokemonId = generateRandomNumber(
      NAME_CONSTANTS.POKEMON_ID.MINIMUM_ID,
      NAME_CONSTANTS.POKEMON_ID.MAXIMUM_ID + 1,
    );

    if (usedPokemonIds.includes(randomPokemonId)) {
      continue;
    }

    usedPokemonIds.push(randomPokemonId);
  }
  return usedPokemonIds;
}
/**
 *
 * @param {Array<number>} pokemonIdsToRetrieve - IDs of pokemon to fetch
 * @returns {Promise<Array<Object>|null>} - a promise of an array of unfiltered objects of
 * pokemon information. It returns null if a pokemon information does not exist
 */
async function retrievePokemonInformationEntries(pokemonIdsToRetrieve) {
  let retrievedPokemonInformationEntries = [];

  for (let i = 0; i <= pokemonIdsToRetrieve.length - 1; i++) {
    let currentPokemonId = pokemonIdsToRetrieve[i];
    let currentPokemonInformation =
      await retrievePokemonInformation(currentPokemonId);

    if (currentPokemonInformation === null) {
      return null;
    }
    retrievedPokemonInformationEntries.push(currentPokemonInformation);
  }

  return retrievedPokemonInformationEntries;
}

/**
 *
 * @param {Array<Object>|null} retrievedPokemonInformationEntries -
 * an array of pokemon information objects, or null if a part of the retrieval failed.
 * @returns {Array<Object>|null} - returns the filtered pokemon information objects, or
 * null if a part of the process failed.
 */
function filterRetrievedPokemonInformationEntries(
  retrievedPokemonInformationEntries,
) {
  let filteredPokemonInformationEntries = [];
  if (retrievedPokemonInformationEntries === null) {
    return null;
  }

  for (let i = 0; i <= retrievedPokemonInformationEntries.length - 1; i++) {
    let pokemonInformationEntry = retrievedPokemonInformationEntries[i];
    let filteredPokemonInformationEntry = filterPokemonInformation(
      pokemonInformationEntry,
    );
    filteredPokemonInformationEntries.push(filteredPokemonInformationEntry);
  }

  return filteredPokemonInformationEntries;
}
/**
 *
 * @param {Array<Object>|null} filteredRetrievedPokemonInformationEntries - an array of pokemon information objects,
 * or null if a part of the filtration process failed.
 * @returns {Array<GameCard>|null} - an array of GameCard objects, or null if a part of the conversion
 * process failed.
 */
function convertPokemonInformationToGameCards(
  filteredRetrievedPokemonInformationEntries,
) {
  let convertedPokemonInformationIntoGameCards = [];

  if (filteredRetrievedPokemonInformationEntries === null) {
    return null;
  }

  for (
    let i = 0;
    i <= filteredRetrievedPokemonInformationEntries.length - 1;
    i++
  ) {
    const filteredPokemonObjectKeys =
      NAME_CONSTANTS.FILTERED_POKEMON_OBJECT_KEYS;

    let currentInformation = filteredRetrievedPokemonInformationEntries[i];
    let currentPokemonId =
      currentInformation[filteredPokemonObjectKeys.POKEMON_ID];
    let currentPokemonName =
      currentInformation[filteredPokemonObjectKeys.POKEMON_NAME];
    let currentPokemonFrontSprite =
      currentInformation[filteredPokemonObjectKeys.POKEMON_FRONT_SPRITE];

    let currentUuid = crypto.randomUUID();

    let newGameCard = new GameCard(
      currentUuid,
      currentPokemonName,
      currentPokemonId,
      currentPokemonFrontSprite,
    );
    convertedPokemonInformationIntoGameCards.push(newGameCard);
  }

  return convertedPokemonInformationIntoGameCards;
}
export { initializeGameCards };
