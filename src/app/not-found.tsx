import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[880px] px-5 py-24">
      <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">404</p>
      <h1 className="mt-4 font-serif text-4xl">This page does not exist.</h1>
      <p className="mt-6">
        <Link
          href="/"
          className="text-accent underline decoration-1 underline-offset-4 hover:text-ink"
        >
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
