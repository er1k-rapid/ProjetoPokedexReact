import React, { useState } from "react";
import PokeCard, { type Pokemon } from "./PokeCard";
import "./Pokedex.css";

export default function Pokedex() {
  const [nome, setNome] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [erro, setErro] = useState("");

  const buscarPokemon = async () => {
    if (!nome.trim()) return;

    setCarregando(true);
    setErro("");
    setPokemon(null);

    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`
      );
      if (!resposta.ok) throw new Error("Pokémon não encontrado");

      const dados: Pokemon = await resposta.json();
      setPokemon(dados);
    } catch (e) {
      setErro("Pokémon não encontrado ou ocorreu um erro na busca.");
    } finally {
      setCarregando(false);
    }
  };

  // Permite buscar ao apertar "Enter"
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") buscarPokemon();
  };

  return (
    <div className="pokedex-wrapper">
      <div className="pokedex-container">
        <h2 className="pokedex-title">🔎 Pokédex</h2>

        <div className="pokedex-search-box">
          <input
            className="pokedex-input"
            type="text"
            placeholder="Digite o nome do Pokémon"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="pokedex-button" onClick={buscarPokemon}>
            Buscar
          </button>
        </div>

        {carregando && <p className="pokedex-loading">Carregando...</p>}
        {erro && <p className="pokedex-error">{erro}</p>}

        {pokemon && <PokeCard pokemon={pokemon} />}
      </div>
    </div>
  );
}