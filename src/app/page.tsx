import ProductGrid from "@/components/products/ProductGrid";
import {PRODUCTS} from "../data/products";
export default function Home() {
  
  return (
    <div className="flex flex-col items-center justify-center py-2">
      <h1>Mahi, Next day, You will implement product page</h1>
      <ProductGrid products={PRODUCTS} />
    </div>
  );
}
