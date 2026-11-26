"use client";
import { useState } from "react";
import BuyForm from "./buy-form";

function ProductList({ products }: { products: any }) {
  const [formOpen, setFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  return (
    <>
      <div className="flex flex-col gap-2">
        {products.data.map((product: any) => (
          <div key={product.id} className="shadow p-2 m-1">
            <div className="flex items-center">
              <img src={product.image_url} width={50} height={50} alt="" />
              {product.name}
            </div>
            <div>{product.description}</div>
            <button
              className="w-full bg-blue-500 text-white rounded mt-1 p-1"
              onClick={() => {
                setSelectedProduct(product);
                setFormOpen(true);
              }}
            >
              Comprar
            </button>
          </div>
        ))}
      </div>
      <BuyForm
        open={formOpen}
        product={selectedProduct}
        onCancel={() => setFormOpen(false)}
      />
    </>
  );
}

export default ProductList;
