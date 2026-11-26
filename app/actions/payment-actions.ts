"use server";

export const createPaymentLink = async (id: string, phoneNumber: string) => {
  const query = await fetch(process.env.EPAY_URL + "/api/v1/payment-links", {
    method: "post",
    headers: {
      authorization: "Bearer " + process.env.EPAY_SECRET_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_id: id,
      expires_in_minutes: 60,
      success_url: "http://localhost:3001/",
      cancel_url: "http://localhost:3001/?cancel",
      metadata: {
        phone: phoneNumber,
      },
    }),
  });
  return await query.json();
};

export const getProducts = async () => {
  const products = await fetch(process.env.EPAY_URL + "/api/v1/products", {
    headers: {
      authorization: "Bearer " + process.env.EPAY_SECRET_KEY!,
    },
  });
  return await products.json();
};

export const getPaymentStatus = async (id: string) => {
  const query = await fetch(
    process.env.EPAY_URL + "/api/v1/payment-links/" + id,
    {
      headers: { Authorization: `Bearer ${process.env.EPAY_SECRET_KEY}` },
    },
  );
  const data = await query.json();
  return data.status;
};

export const getPayments = async () => {
  const query = await fetch(process.env.EPAY_URL + "/api/v1/payment-links", {
    headers: {
      Authorization: `Bearer ${process.env.EPAY_SECRET_KEY}`,
    },
  });
  return await query.json();
};
