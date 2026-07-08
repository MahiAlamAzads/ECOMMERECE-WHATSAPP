import ProductGrid from "@/components/products/ProductGrid";
import {PRODUCTS} from "../data/products";
export default function Home() {
  
  return (
    <div className="flex flex-col items-center justify-center py-2">
      <ProductGrid products={PRODUCTS} />
    </div>
  );
}
