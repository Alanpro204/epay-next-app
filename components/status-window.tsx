"use client";

import { getPaymentStatus } from "@/app/actions/get-payment";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

function StatusWindow() {
  const searchParams = useSearchParams();
  const cancel = searchParams.get("cancel");
  const id = searchParams.get("epay_payment_link");
  const [status, setStatus] = useState(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const fetchPaymentStatus = async () => {
      const status = await getPaymentStatus(id || "");
      setStatus(status);
    };
    if (id) fetchPaymentStatus();
  }, [id]);

  console.log(cancel == "");
  if ((!id && cancel != "") || !visible) return null;
  return (
    <div className="fixed top-0 bottom-0 left-0 right-0 bg-black/30 z-10 flex items-center">
      <div className="bg-white p-2 m-2 w-full flex flex-col gap-3">
        {status ? (
          status == "paid" ? (
            <div>
              El pago se efectuó correctamente
              <button
                className="w-full bg-blue-500 text-white rounded mt-1 p-1"
                onClick={() => setVisible(false)}
              >
                Cerrar
              </button>
            </div>
          ) : status == "pending" ? (
            <div>
              El pago está pendiente
              <button
                className="w-full bg-blue-500 text-white rounded mt-1 p-1"
                onClick={() => setVisible(false)}
              >
                Cerrar
              </button>
            </div>
          ) : (
            <></>
          )
        ) : cancel == "" ? (
          <div>
            El pago fue cancelado
            <button
              className="w-full bg-blue-500 text-white rounded mt-1 p-1"
              onClick={() => setVisible(false)}
            >
              Cerrar
            </button>
          </div>
        ) : (
          <div>Cargando..</div>
        )}
      </div>
    </div>
  );
}

export default StatusWindow;
