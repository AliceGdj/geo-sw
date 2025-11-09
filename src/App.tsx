import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Planet, PlanetsResponse } from "@/types";

export default function App() {
  const [page, setPage] = useState(1);

  const {
    data: planetsResponse,
    isError,
    isPending,
  } = useQuery({
    queryKey: ["planetsResponse", { page }],
    queryFn: async () => {
      const response = await fetch(
        `https://swapi.dev/api/planets/?page=${page}`,
      );
      return (await response.json()) as PlanetsResponse;
    },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold underline">Geo SW</h1>
      {isPending && <div>Loading...</div>}
      {!isPending && (
        <>
          <ul>
            {planetsResponse!.results?.map((planet: Planet) => {
              return (
                <li key={planet.name}>
                  {planet.name} - Climate: {planet.climate} - Terrain:{" "}
                  {planet.terrain}
                </li>
              );
            })}
          </ul>
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            Decrease Page ({page})
          </button>
          <button onClick={() => setPage(page + 1)}>
            Increase Page ({page})
          </button>
        </>
      )}
      {isError && <div>Something went wrong...</div>}
    </div>
  );
}
