import { useState } from "react";
import type { Planet } from "@/types";
import Favorite_not_selected from "@/assets/icons/favorite_not_selected.svg?react";
import Favorite_selected from "@/assets/icons/favorite_selected.svg?react";

export default function PlanetModule({ planet }: { planet: Planet }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div
      key={planet.name}
      className="flex flex-row gap-3 items-center border-b-3 border-white/25 py-3"
    >
      <p className="planetChip">{planet.name} </p>
      <div className="flex flex-col flex-1 overflow-x-hidden">
        <p className="block truncate">Climate: {planet.climate}</p>
        <p className="block truncate">Terrain: {planet.terrain}</p>
      </div>

      <button
        className="bg-transparent! ml-auto"
        onClick={() => setIsFavorite(!isFavorite)}
      >
        {isFavorite ? (
          <Favorite_selected className="w-6 h-6" fill="red" />
        ) : (
          <Favorite_not_selected className="w-6 h-6" fill="white" />
        )}
      </button>
    </div>
  );
}
