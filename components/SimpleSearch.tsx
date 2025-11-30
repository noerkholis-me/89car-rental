"use client";

import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface SimpleSearchProps {
  onSearch: (query: string) => void;
  value?: string;
}

export default function SimpleSearch({ onSearch, value = "" }: SimpleSearchProps) {
  const [searchValue, setSearchValue] = useState(value);

  useEffect(() => {
    setSearchValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchValue(newValue);
    onSearch(newValue);
  };

  const clearSearch = () => {
    setSearchValue("");
    onSearch("");
  };

  return (
    <div className="relative w-full ">
      <Input
        type="text"
        placeholder="Search by car make, model..."
        value={searchValue}
        onChange={handleChange}
        className="w-full h-12 md:h-14 pl-4 pr-24 text-base border-gray-300 focus:border-black"
      />
      {searchValue && (
        <Button
          onClick={clearSearch}
          variant="ghost"
          size="icon"
          className="absolute right-14 top-1/2 -translate-y-1/2 h-10 w-10 hover:bg-gray-100"
        >
          <X className="h-5 w-5 text-gray-600" />
        </Button>
      )}
      <Button
        className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-black hover:bg-gray-800"
        size="icon"
      >
        <Search className="h-5 w-5 text-white" />
      </Button>
    </div>
  );
}
