"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CategoryFilter } from "./CategoryFilter";
import { PriceFilter } from "./PriceFilter";

interface ProductFiltersProps {
  categories: string[];

  selectedCategories: string[];

  onCategoryChange: (category: string) => void;

  price: [number, number];

  minPrice: number;
  maxPrice: number;

  onPriceChange: (price: [number, number]) => void;

  onClear: () => void;
}

export function ProductFilters({
  categories,
  selectedCategories,
  onCategoryChange,
  price,
  minPrice,
  maxPrice,
  onPriceChange,
  onClear,
}: ProductFiltersProps) {
  return (
    <Card className="w-full overflow-hidden border">
      <CardHeader className="pb-4">
        <CardTitle>Filters</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">

        <CategoryFilter
          categories={categories}
          selected={selectedCategories}
          onChange={onCategoryChange}
        />

        <Separator />

        <PriceFilter
          value={price}
          min={minPrice}
          max={maxPrice}
          onChange={onPriceChange}
        />

        <Separator />

        <button
          onClick={onClear}
          className="w-full rounded-md border p-2 text-sm hover:bg-muted"
        >
          Clear Filters
        </button>

      </CardContent>
    </Card>
  );
}