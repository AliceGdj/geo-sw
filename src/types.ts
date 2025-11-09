export interface PlanetsResponse {
  count: number;
  next: string;
  previous: null;
  results: Planet[];
}

export interface Planet {
  name: string;
  rotation_period: string;
  orbital_period: string;
  diameter: string;
  climate: string;
  gravity: string;
  terrain: string;
  surface_water: string;
  population: string;
  residents: string[];
  films: string[];
  created: Date;
  edited: Date;
  url: string;
}

export interface PlanetExtended extends Planet {
  isFavorite: boolean;
}

export interface BannerProps {
  value: string;
  onChange: (search: string) => void;
}

export interface SearchProps {
  value: string;
  onChange: (search: string) => void;
}

export interface FilterProps {
  activeLevel: number | null;
  onSelect: (level: number | null) => void;
  showFilter: boolean;
  setShowFilter: (show: boolean) => void;
}

export interface PlanetsListProps {
  planets: Planet[] | undefined;
  isLastPage: boolean;
  showPagination: boolean;
  isError: boolean;
  isPending: boolean;
  page: number;
  setPage: (page: number) => void;
}
