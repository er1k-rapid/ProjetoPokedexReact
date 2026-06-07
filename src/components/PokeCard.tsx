import React, { useState, useEffect } from "react";
import "./PokeCard.css";

// Reutilizando a tipagem do Pokémon
export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
  };
  types: Array<{
    type: { name: string };
  }>;
};

interface PokeCardProps {
  pokemon: Pokemon;
}

export default function PokeCard({ pokemon }: PokeCardProps) {
  const [isFavorito, setIsFavorito] = useState(false);

  // useEffect para exibir a mensagem no console quando o pokemon mudar
  useEffect(() => {
    if (pokemon) {
      // Formata o nome com a primeira letra maiúscula para o log ficar bonito
      const nomeFormatado = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
      console.log(`Pokémon ${nomeFormatado} carregado com sucesso!`);
    }
  }, [pokemon]);

  // Reseta o estado de favorito ao buscar um novo Pokémon
  useEffect(() => {
    setIsFavorito(false);
  }, [pokemon.name]);

  const alternarFavorito = () => {
    setIsFavorito(!isFavorito);
  };

  return (
    <div className="pokecard-container">
      <div className="pokecard-header">
        <h3 className="pokecard-name">
          {pokemon.name} {isFavorito && <span className="star-icon">⭐</span>}
        </h3>
        <button 
          className={`fav-button ${isFavorito ? "is-fav" : ""}`} 
          onClick={alternarFavorito}
        >
          {isFavorito ? "Desfavoritar" : "Favoritar ❤️"}
        </button>
      </div>

      {pokemon.sprites.front_default && (
        <img
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          className="pokecard-image"
        />
      )}

      <div className="pokecard-info">
        <p><strong>Altura:</strong> {pokemon.height * 10} cm</p>
        <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>
        <p>
          <strong>Tipo:</strong>{" "}
          <span className="pokecard-types">
            {pokemon.types.map((t) => t.type.name).join(" / ")}
          </span>
        </p>
      </div>
    </div>
  );
}