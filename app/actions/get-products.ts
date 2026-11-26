"use server";

export const getProducts = async () => {
  const products = await fetch("http://localhost:3000/api/v1/products", {
    headers: {
      authorization: "Bearer " + process.env.EPAY_SECRET_KEY!,
    },
  });
  return await products.json();
};
