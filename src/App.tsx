import { useEffect, useState } from "react";
import {
  useInfiniteQuery,
  useQuery,
  type InfiniteData,
} from "@tanstack/react-query";
import type { PlanetsResponse } from "@/types";
import Banner from "@/components/Banner";
import FilterBar from "@/components/FilterBar";
import PlanetsList from "@/components/PlanetsList";

export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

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

  const {
    data: planetsInfinite,
    isPending: isPendingInfinite,
    isError: isErrorInfinite,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["planetsInfinite"],
    queryFn: async ({ pageParam = "https://swapi.dev/api/planets/" }) => {
      const res = await fetch(pageParam);
      return (await res.json()) as PlanetsResponse;
    },
    getNextPageParam: (lastPage) => lastPage.next ?? undefined,
    select: (data: InfiniteData<PlanetsResponse>) =>
      data.pages.flatMap((page) => page.results),
  });

  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const filtered = (planetsInfinite ?? []).filter(
    (planet) =>
      planet.name.toLowerCase().includes(search.toLowerCase()) ||
      planet.terrain.toLowerCase().includes(search.toLowerCase()) ||
      planet.climate.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="w-screen h-screen flex flex-col">
      <Banner value={search} onChange={setSearch} />
      <FilterBar />
      <PlanetsList
        planets={search ? filtered : planetsResponse?.results}
        isLastPage={!planetsResponse?.next}
        showPagination={!search}
        isError={isError || isErrorInfinite}
        isPending={isPending || isPendingInfinite}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}
