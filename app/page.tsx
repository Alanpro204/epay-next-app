import ProductList from "@/components/product-list";
import StatusWindow from "@/components/status-window";
import { getProducts } from "./actions/payment-actions";

export default async function Home() {
  const products = await getProducts();
  return (
    <div className="">
      <nav className="px-2 py-3 text-lg bg-blue-400 flex items-center gap-2">
        <div className="text-2xl p-2 rounded-md bg-white w-8 h-8 flex justify-center items-center">
          $
        </div>
        <div>Aplicación de recargas</div>
      </nav>
      <h1 className="text-2xl pt-5 font-semibold">Recargas nacionales</h1>

      <ProductList products={products} />
      <StatusWindow />
    </div>
  );
}
