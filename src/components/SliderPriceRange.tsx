import { Slider } from "@/components/ui/slider"

export function SliderPriceRange() {
  return (
    <Slider
      defaultValue={[75]}
      max={100}
      step={1}
      className="max-w-"
    />
  )
}
