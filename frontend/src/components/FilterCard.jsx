import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const FilterCard = ({ filterData, filters, onFilterChange, onClearFilters }) => {
  return (
    <div className="w-full rounded-md bg-white p-2 md:max-h-[calc(100dvh-6rem)] md:overflow-y-auto">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-base font-bold">Filter Jobs</h1>
        <button
          type="button"
          onClick={onClearFilters}
          className="text-sm text-purple-700 hover:underline"
        >
          Clear
        </button>
      </div>
      <hr className="mt-2" />

      {filterData.map((data) => (
        <section key={data.filterType} className="mt-2">
          <h2 className="text-sm font-bold">{data.filterType}</h2>
          <RadioGroup
            value={filters[data.filterType] || ""}
            onValueChange={(value) => onFilterChange(data.filterType, value)}
            className="mt-1 gap-0"
          >
            {data.array.map((option, index) => {
              const label = typeof option === "string" ? option : option.label;
              const value = typeof option === "string" ? option : option.value;
              const itemId = `${data.filterType}-${index}`;
              const isSelected = filters[data.filterType] === value;

              return (
                <div
                  key={itemId}
                  className={`my-0.5 flex items-center space-x-2 rounded-md border px-2 py-1 transition-colors ${
                    isSelected
                      ? "border-purple-500 bg-purple-50 shadow-sm"
                      : "border-transparent hover:border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <RadioGroupItem value={value} id={itemId} />
                  <Label
                    htmlFor={itemId}
                    className={`flex-1 cursor-pointer text-sm ${
                      isSelected ? "font-semibold text-purple-700" : "text-gray-700"
                    }`}
                  >
                    {label}
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        </section>
      ))}
    </div>
  );
};

export default FilterCard;
