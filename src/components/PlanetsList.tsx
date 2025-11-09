import type { Planet, PlanetsListProps } from "@/types";
import PlanetModule from "./PlanetModule";

export default function PlanetsList({
  planets,
  isLastPage,
  showPagination,
  isError,
  isPending,
  page,
  setPage,
}: PlanetsListProps) {
  return (
    <div className="md:px-[var(--padding-right-desktop-custom)] px-[var(--padding-right-mobile-custom)] overflow-y-auto">
      {isPending && <div>Loading...</div>}
      {!isPending && (
        <>
          {!planets || (planets.length === 0 && <div>No planets found.</div>)}
          {planets!.map((planet: Planet) => {
            return (
              <div key={planet.name}>
                <PlanetModule planet={planet} />
              </div>
            );
          })}
          <div
            className={
              page === 1
                ? "flex justify-end py-15"
                : "flex justify-between py-15"
            }
          >
            {showPagination && page !== 1 && (
              <button onClick={() => setPage(page - 1)}>Previous</button>
            )}
            {showPagination && !isLastPage && (
              <button onClick={() => setPage(page + 1)}>Next Page</button>
            )}
          </div>
        </>
      )}
      {isError && <div>Something went wrong...</div>}
    </div>
  );
}
