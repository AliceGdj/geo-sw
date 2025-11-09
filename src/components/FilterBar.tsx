import FilterIcon from "@/assets/icons/filter.svg?react";

export default function FilterBar() {
  return (
    <div className="sticky flex justify-end">
      <button
        className="filterButton"
        onClick={() => console.log("Filter clicked")}
      >
        Filter
        <FilterIcon
          className="w-10 h-10 border-white border-2 rounded-full p-2 flex-none"
          fill="white"
        />
      </button>
    </div>
  );
}
