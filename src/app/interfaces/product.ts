export interface Product {
  sku: string;
  name: string;
  brand: string;
  price: number;
  amount: number;
  category: string;
  image: string;
  status: "active" | "inactive";
}