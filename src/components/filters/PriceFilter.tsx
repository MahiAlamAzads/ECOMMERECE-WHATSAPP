"use client";

import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";

interface Props {
  value: [number, number];

  min: number;

  max: number;

  onChange: (value: [number, number]) => void;
}

export function PriceFilter({
  value,
  min,
  max,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">

      <h3 className="font-semibold">
        Price
      </h3>

      <Slider
        value={value}
        min={min}
        max={max}
        step={100}
        onValueChange={(v) => onChange(v as [number, number])}
      />

      <div className="flex gap-3">
        <Input
          type="number"
          value={value[0]}
          onChange={(e) =>
            onChange([Number(e.target.value), value[1]])
          }
        />

        <Input
          type="number"
          value={value[1]}
          onChange={(e) =>
            onChange([value[0], Number(e.target.value)])
          }
        />
      </div>
    </div>
  );
}