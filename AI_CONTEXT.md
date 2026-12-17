
# `src/` Context

## File Tree

```text
src/
├── api/
│   └── apiHandler.js
├── components/
│   ├── App.jsx
│   ├── AppFooter.jsx
│   └── AppHeader.jsx
├── hooks/
│   └── useGameCards.jsx
├── models/
│   └── GameCard.js
├── main.jsx
└── nameConstants.js
```

## File Contents

### `src/api/apiHandler.js`

```js
import NAME_CONSTANTS from "../nameConstants.js";
// apiHandler.js
async function retrievePokemonInformation(pokemonId) {
  const options = { method: "GET" };
  const baseUrl = NAME_CONSTANTS.BASE_URL;
  const retrievalUrl = baseUrl + `${pokemonId}/`;

  try {
    let response = await fetch(retrievalUrl, options);
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }
    let pokemonData = response.json();
    return pokemonData;
  } catch (error) {
    console.log(`${error} occurred. Unable to retrieve pokemon data`);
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

  return filterPokemonInformation;
}

function generateRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}
```

### `src/components/App.jsx`

```jsx
function App() {
    
}

export default App;
```

### `src/components/AppFooter.jsx`

```jsx
function AppFooter({}){
    
}

export default AppFooter;
```

### `src/components/AppHeader.jsx`

```jsx
function AppHeader({}){
}

export default AppHeader
```

### `src/hooks/useGameCards.jsx`

```jsx
import { useState } from "react";

function useGameCards(){
    const [gameCards, setGameCards] = useState({});

}
```

### `src/models/GameCard.js`

```js
class GameCard {
  /**
   *
   * @param {String} uuid
   * @param {String} imageUrl
   * @param {Boolean} isSelected
   */
  constructor(uuid, imageUrl, isSelected = false) {
    this.uuid = uuid;
    this.imageUrl = imageUrl;
    this.isSelected = isSelected;
  }

  markAsSelected() {
    return new GameCard(this.uuid, this.imageUrl, true);
  }

  markAsUnselected() {
    return new GameCard(this.uuid, this.imageUrl, false);
  }
  
}
```

### `src/main.jsx`

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App";
createRoot(document.querySelector("#root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

### `src/nameConstants.js`

```js
// nameConstants.js

const NAME_CONSTANTS = {
  BASE_URL: "https://pokeapi.co/api/v2/pokemon/",
  FILTERED_POKEMON_OBJECT_KEYS: {
    POKEMON_ID: "pokemonId",
    POKEMON_NAME: "pokemonName",
    POKEMON_FRONT_SPRITE: "pokemonFrontSprite"
  },
};

export default NAME_CONSTANTS;
```
