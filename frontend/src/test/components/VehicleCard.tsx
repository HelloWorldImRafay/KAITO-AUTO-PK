import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

interface VehicleCardProps {
  stockNumber: string;
  maker: string;
  name: string;
  model: string;
  highestBid: string;
  imageUrl: string;
  tag: "PRE-ARRIVAL" | "AVAILABLE";
}

export function VehicleCard({
  stockNumber,
  maker,
  name,
  model,
  highestBid,
  imageUrl,
  tag,
}: VehicleCardProps) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      {/* Image Container */}
      <div className="relative">
        <ImageWithFallback
          src={imageUrl}
          alt={`${maker} ${name}`}
          className="w-full h-48 object-cover"
        />
        {/* Tag */}
        <div
          className={`absolute top-3 right-3 px-3 py-1 rounded border ${
            tag === "PRE-ARRIVAL"
              ? "bg-white border-gray-400"
              : "bg-white border-gray-400"
          }`}
        >
          {tag}
        </div>
      </div>

      {/* Vehicle Details */}
      <div className="p-4">
        <div className="space-y-1 mb-4">
          <p className="text-gray-900">
            <span>STOCK NUMBER : {stockNumber}</span>
          </p>
          <p className="text-gray-900">
            <span>MAKER : {maker}</span>
          </p>
          <p className="text-gray-900">
            <span>NAME : {name}</span>
          </p>
          <p className="text-gray-900">
            <span>MODEL : {model}</span>
          </p>
          <p className="text-gray-900">
            <span>HIGHEST BID : {highestBid}</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1 border-gray-400 hover:bg-gray-100 hover:shadow-md transition-all rounded-md"
          >
            PLACE BID
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-gray-400 hover:bg-gray-100 hover:shadow-md transition-all rounded-md"
          >
            VIEW DETAIL
          </Button>
        </div>
      </div>
    </div>
  );
}
