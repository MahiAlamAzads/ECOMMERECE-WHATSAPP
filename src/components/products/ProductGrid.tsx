"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Product } from "@/types/products";
import { ProductCard } from "./product-card";
import { ProductFilters } from "../filters/ProductFilters";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const categories = [
  "Electronics",
  "Fashion",
  "Home",
  "Sports",
  "Books",
  "Beauty",
];

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [price, setPrice] = useState<[number, number]>([100, 5000]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setPrice([100, 5000]);
  };

  const filters = (
    <ProductFilters
      categories={categories}
      selectedCategories={selectedCategories}
      onCategoryChange={(category) =>
        setSelectedCategories((prev) =>
          prev.includes(category)
            ? prev.filter((c) => c !== category)
            : [...prev, category],
        )
      }
      price={price}
      minPrice={100}
      maxPrice={5000}
      onPriceChange={setPrice}
      onClear={clearFilters}
    />
  );

  return (
    <section className="container mx-auto px-4 py-6">
      {/* Mobile Filter Button */}
      <div className="mb-6 flex justify-end lg:hidden">
        <Drawer>
          <DrawerTrigger className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </DrawerTrigger>

          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
            </DrawerHeader>

            <div className="px-4 pb-6">{filters}</div>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="flex gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-24">{filters}</div>
        </aside>

        {/* Products */}
        <main className="flex-1">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.link} product={product} />
            ))}
          </div>
        </main>
      </div>
    </section>
  );
}
