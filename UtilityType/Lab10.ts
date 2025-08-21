interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

type ProductSummary =Pick<Product, "id"| "name">;

const picker :ProductSummary={
    id:3,
    name:"John"
}