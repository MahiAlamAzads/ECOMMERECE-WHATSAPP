"use client";

import { Checkbox } from "@/components/ui/checkbox";

interface Props {
  categories: string[];

  selected: string[];

  onChange: (category: string) => void;
}

export function CategoryFilter({
  categories,
  selected,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">

      <h3 className="font-semibold">
        Categories
      </h3>

      <div className="space-y-3">
        {categories.map((category) => (
          <label
            key={category}
            className="flex cursor-pointer items-center gap-3"
          >
            <Checkbox
              checked={selected.includes(category)}
              onCheckedChange={() => onChange(category)}
            />

            <span className="text-sm">
              {category}
            </span>
          </label>
        ))}
      </div>

    </div>
  );
}