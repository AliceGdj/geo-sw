import type { SearchProps } from "@/types";
import search from "../assets/icons/search.svg";

export default function SearchBar({ value, onChange }: SearchProps) {
  return (
    <div className="bg-white focus-within:ring-3 focus-within:ring-blue-500 rounded-full flex items-center sm:min-w-md p-2 sm:p-4">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for planets..."
        className="flex-1 outline-none cursor-pointer text-gray-800 placeholder-gray-400"
      />
      <img src={search} alt="search" className="w-5 h-5" />
    </div>
  );
}
