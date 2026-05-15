import React, { useState } from "react";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState("");
  const [pokemonData, setPokemonData] = useState(null);
  const [error, setError] = useState("");

  const searchPokemon = async () => {
    if (!pokemon) return;

    try {
      setError("");

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`
      );

      if (!response.ok) {
        throw new Error("Pokemon not found");
      }

      const data = await response.json();
      setPokemonData(data);
    } catch (err) {
      setPokemonData(null);
      setError(err.message);
    }
  };

  return (
    <div className="App">
      <h1>Pokemon Searcher</h1>

      <input
        type="text"
        placeholder="Enter pokemon name"
        value={pokemon}
        onChange={(e) => setPokemon(e.target.value)}
      />

      <button onClick={searchPokemon}>Search</button>

      {error && <p>{error}</p>}

      {pokemonData && (
        <div className="pokemon-card">
          <h2>{pokemonData.name.toUpperCase()}</h2>

          <img
            src={pokemonData.sprites.front_default}
            alt={pokemonData.name}
          />

          <p>
            Type:{" "}
            {pokemonData.types.map((type) => type.type.name).join(", ")}
          </p>

          <p>Height: {pokemonData.height}</p>

          <p>Weight: {pokemonData.weight}</p>
        </div>
      )}
    </div>
  );
}

export default App;