import { getPayments } from "../actions/get-payment-list";

async function page() {
  const payments = await getPayments();
  return (
    <div>
      <nav className="px-2 py-3 text-lg bg-blue-400 flex items-center gap-2">
        <div className="text-2xl p-2 rounded-md bg-white w-8 h-8 flex justify-center items-center">
          $
        </div>
        <div>Aplicación de recargas</div>
      </nav>
      <h1 className="text-2xl pt-5 font-semibold">Listado de pagos</h1>
      <div className="flex flex-col gap-2 px-2">
        {payments.data.map((payment: any) => (
          <div>
            <div>
              <strong>Id: </strong>
              {payment.id}
            </div>
            <div>
              <strong>Status: </strong>
              {payment.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default page;
