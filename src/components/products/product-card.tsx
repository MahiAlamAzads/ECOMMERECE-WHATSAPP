import { Price, PriceValue } from "@/components/shadcnblocks/price";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Product } from "@/types/products";
import Link from "next/dist/client/link";
import Image from "next/image";

interface ProductCardProps {
  className?: string;
}

const ProductCard = ({
  className,
  product,
}: ProductCardProps & { product: Product }) => {
  const { regular, sale, currency } = product.price;

  return (
    <Link
      href={product.link}
      className={cn(
        "block max-w-md transition-opacity hover:opacity-80",
        className,
      )}
    >
      <Card className="h-full overflow-hidden p-0">
        <CardHeader className="relative block p-0">
          <AspectRatio ratio={1.268115942} className="overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={400}
              height={400}
              className="block size-full object-cover object-center"
            />
          </AspectRatio>
          {product.badge && (
            <Badge
              style={{
                background: product.badge.backgroundColor,
              }}
              className="absolute inset-s-4 top-4"
            >
              {product.badge.text}
            </Badge>
          )}
        </CardHeader>
        <CardContent className="flex h-full flex-col gap-4 pb-6">
          <CardTitle className="text-xl text-center font-open">
            {product.name}
          </CardTitle>
          <CardDescription className="font-medium text-muted-foreground text-center">
            {product.description}
          </CardDescription>
          <div className="mx-auto">
            <Price
              onSale={sale != null}
              className="text-lg font-semibold text-center"
            >
              <PriceValue
                price={regular}
                currency={currency}
                variant="regular"
              />
              <PriceValue price={sale} currency={currency} variant="sale" />
            </Price>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export { ProductCard };
