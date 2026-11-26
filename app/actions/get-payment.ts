"use server";

export const getPaymentStatus = async (id: string) => {
  const query = await fetch(
    `http://localhost:3000/api/v1/payment-links/${id}`,
    {
      headers: { Authorization: `Bearer ${process.env.EPAY_SECRET_KEY}` },
    },
  );
  const data = await query.json();
  return data.status;
};
