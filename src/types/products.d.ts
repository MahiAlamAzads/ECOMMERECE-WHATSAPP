interface ProductPrice {
  regular: number;
  sale?: number;
  currency: string;
}

export interface Product {
  name: string;
  image: {
    src: string;
    alt: string;
  };
  link: string;
  description: string;
  price: ProductPrice;
  badge: {
    text: string;
    backgroundColor?: string;
  };
}