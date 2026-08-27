import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold text-slate-900"
        >
          B2B <span className="text-blue-600">E-Commerce App</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">

          <Link
            href="/"
            className="text-sm text-slate-600 hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="text-sm text-slate-600 hover:text-blue-600"
          >
            Products
          </Link>

          <Link
            href="/products/1"
            className="text-sm text-slate-600 hover:text-blue-600"
          >
            Dynamic Route
          </Link>

          <Link
            href="/contact"
            className="text-sm text-slate-600 hover:text-blue-600"
          >
            Contact
          </Link>

          <Link
            href="/login"
            className="text-sm text-slate-600 hover:text-blue-600"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Register
          </Link>

        </div>

      </div>
    </nav>
  );
}