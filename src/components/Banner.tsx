import type { BannerProps } from "@/types";
import SearchBar from "./SearchBar";

export default function Banner({ value, onChange }: BannerProps) {
  return (
    <nav className="sticky top-0 z-10 flex flex-col items-center justify-center p-10">
      <h1>Geo Star Wars</h1>
      <h2>Rediscover Star Wars and book your starship cruise now!</h2>
      <SearchBar value={value} onChange={onChange} />
    </nav>
  );
}
