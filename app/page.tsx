import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">

      <Navbar />

      <section className="flex flex-1 items-center justify-center px-6">

        <div className="text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
            B2B E-Commerce Application
          </p>

          <h1 className="text-5xl font-bold text-slate-900">
            Hello World
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-slate-500">
            A simple Next.js application created to
            practice routing, dynamic routing,
            components, props, and form validation.
          </p>

        </div>

      </section>

      <footer className="border-t border-slate-200 bg-slate-50 py-6">
        <p className="text-center text-sm text-slate-500">
          Created for Advance Web Tech Practice
        </p>
      </footer>

    </main>
  );
}