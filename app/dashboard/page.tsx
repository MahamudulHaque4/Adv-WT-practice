import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-5xl px-6 py-12">

        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">

          <p className="text-sm font-semibold text-blue-600">
            DASHBOARD
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Welcome to your Dashboard
          </h1>

          <p className="mt-3 text-slate-600">
            You have successfully logged in to the
            B2B E-Commerce App.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {/* Profile */}
            <div className="rounded-lg border border-slate-200 p-5">
              <h2 className="font-semibold text-slate-900">
                Profile
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                View your profile information.
              </p>
            </div>

            {/* Products */}
            <div className="rounded-lg border border-slate-200 p-5">
              <h2 className="font-semibold text-slate-900">
                Products
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Browse available products.
              </p>
            </div>

            {/* Account */}
            <div className="rounded-lg border border-slate-200 p-5">
              <h2 className="font-semibold text-slate-900">
                Account
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Manage your account.
              </p>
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
              Logout
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}