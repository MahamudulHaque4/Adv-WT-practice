import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 800,
  },
  {
    id: 2,
    name: "Mobile Phone",
    price: 500,
  },
  {
    id: 3,
    name: "Headphone",
    price: 100,
  },
  {
    id: 4,
    name: "IPad",
    price: 1000,
  },
  {
    id: 5,
    name: "Monitor",
    price: 10000,
  },{
    id: 6,
    name: "Television",
    price: 5000,
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-5xl px-6 py-12">

        <h1 className="text-3xl font-bold text-slate-900">
          Products
        </h1>

        <p className="mt-2 text-slate-600">
          Simple product list for our B2B E-Commerce App.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >

              <h2 className="text-xl font-semibold text-slate-900">
                {product.name}
              </h2>

              <p className="mt-3 text-slate-600">
                Price: ${product.price}
              </p>

              <Link
                href={`/products/${product.id}`}
                className="mt-5 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                View Details
              </Link>

            </div>
          ))}

        </div>

        <div className="mt-8 flex gap-3">

            <Link
              href="/"
              className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Back Home
            </Link>

            {/* <Link
              href="/"
              className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Back Home
            </Link> */}

          </div>

      </div>

    </main>
  );
}

