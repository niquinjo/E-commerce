import ProductCard from "./_components/cards";
import { Header } from "./_components/header";
import { Hero } from "./_components/hero";

export default function Home() {
  return (
    <>
      <div>
        <Header />
        <Hero />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </>
  );
}