"use server";

export const createPaymentLink = async (id: string, phoneNumber: string) => {
  const query = await fetch("http://localhost:3000/api/v1/payment-links", {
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
