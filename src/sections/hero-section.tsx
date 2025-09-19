import { NextLink } from "@site/utilities/deps";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-2xl py-24 sm:py-32 lg:py-40">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">Next Shopify Storefront</h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          A <b>Shopping Cart</b> built with <b>TypeScript</b>, <b>Tailwind CSS</b>, <b>Headless UI</b>, <b>Next.js</b>,{" "}
          <b>React.js</b>, <b>Shopify Hydrogen React</b>,... and <b>Shopify Storefront GraphQL API</b>.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <NextLink
            href="/products"
            className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Browse Products
          </NextLink>
        </div>
      </div>
    </section>
  );
}
