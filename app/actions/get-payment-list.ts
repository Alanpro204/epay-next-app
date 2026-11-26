"use server";

export const getPayments = async () => {
  const query = await fetch("http://localhost:3000/api/v1/payment-links", {
    headers: {
      Authorization: `Bearer ${process.env.EPAY_SECRET_KEY}`,
    },
  });
  return await query.json();
};
