import { Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Navigation() {
  return (
    <div className="bg-white border-b border-gray-300 py-4 px-4 md:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <span className="tracking-wider">K</span>
            <span className="tracking-wider">A</span>
          </div>
          <div className="border-l border-gray-400 h-10 mx-2"></div>
          <span className="tracking-wide text-gray-700">KAITO AUTO PK</span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md w-full">
          <div className="relative">
            <Input
              type="text"
              placeholder="SEARCH"
              className="pr-10 border-gray-400"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full hover:bg-gray-100"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-gray-400 hover:bg-gray-100 hover:shadow-md transition-all rounded-md px-6"
          >
            LOGIN
          </Button>
          <Button
            variant="outline"
            className="border-gray-400 hover:bg-gray-100 hover:shadow-md transition-all rounded-md px-6"
          >
            MEMBERSHIP
          </Button>
          <Button
            variant="outline"
            className="border-gray-400 hover:bg-gray-100 hover:shadow-md transition-all rounded-md px-6"
          >
            LANGUAGE
          </Button>
        </div>
      </div>
    </div>
  );
}
