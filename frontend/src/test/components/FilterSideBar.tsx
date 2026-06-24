import { Button } from "./ui/button";

export function FilterSidebar() {
  const filterOptions = [
    "Goods",
    "Body Type",
    "Maker",
    "Model",
    "Year",
    "Due in Place",
    "Fuel",
    "Damage Type",
    "Drive Condition",
    "Steering Wheel",
    "Drive System",
  ];

  return (
    <div className="bg-gray-200 border border-gray-300 rounded-lg p-4 shadow-md">
      <Button
        className="w-full mb-4 bg-white text-black border border-gray-400 hover:bg-gray-100 hover:shadow-md rounded-md"
        variant="outline"
      >
        FILTER
      </Button>
      <div className="space-y-2">
        {filterOptions.map((option) => (
          <div
            key={option}
            className="bg-gray-300 px-4 py-2 rounded border border-gray-400 cursor-pointer hover:bg-gray-400 transition-colors"
          >
            {option}
          </div>
        ))}
      </div>
    </div>
  );
}
