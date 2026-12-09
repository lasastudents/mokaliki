import Link from "next/link";

export default function NotFound() {
  return (
    <section className="blueprint flex min-h-[80vh] items-center bg-ink pt-24 text-white">
      <div className="container-x">
        <span className="eyebrow">Error 404</span>
        <h1 className="mt-5 text-5xl font-black sm:text-7xl">Circuit open.</h1>
        <p className="mt-5 max-w-lg text-lg text-steel-300">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <Link href="/" className="btn-primary mt-10">Back to home</Link>
      </div>
    </section>
  );
}
