import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
        <p className="mt-2 text-slate-600">
          We would love to hear from you!
        </p>
        <p className="mt-4 text-slate-600">
          You can reach us at contact@company.com
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Back Home
        </Link>
      </div>
    </main>
  );
}