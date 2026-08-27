import Link from "next/link";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-12">
        
        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-medium text-blue-600">
            Dynamic Product Page
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Product Details
          </h1>

          <div className="mt-6 space-y-3 text-slate-700">
            <p>
              <strong>Product ID:</strong> {id}
            </p>

            <p>
              <strong>Product Name:</strong> Product {id}
            </p>

            {/* <p>
              <strong>Route:</strong> /products/{id}
            </p> */}
          </div>
        </div>
        <div className="mt-8 flex gap-3">
          <Link
            href="/products"
            className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            View Products
          </Link>

          <Link
            href="/"
            className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}

