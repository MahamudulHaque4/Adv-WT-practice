import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
};

export default function ProductCard({
  id,
  name,
  price,
}: ProductCardProps) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Price: ${price}</p>

      <Link href={`/products/${id}`}>
        View Product
      </Link>
    </div>
  );
}