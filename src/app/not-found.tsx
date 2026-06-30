import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center">
      <p className="text-sm font-bold uppercase text-leaf-700 dark:text-leaf-300">404</p>
      <h1 className="mt-3 text-4xl font-black">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        The grocery aisle you opened does not exist. Head back to the store and keep shopping.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </section>
  );
}
