import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center bg-petal">
      <div className="shell py-32">
        <h1 className="text-6xl lg:text-8xl">Faqja nuk u gjet</h1>
        <p className="mt-6 max-w-[44ch] text-lg">
          Faqja që kërkoni nuk ekziston ose është zhvendosur.
        </p>
        <Link href="/fragrances" className="action mt-10">
          Shiko parfumet
        </Link>
      </div>
    </main>
  );
}
