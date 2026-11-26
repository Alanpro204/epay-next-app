"use client";

import { createPaymentLink } from "@/app/actions/create-payment-link";
import { useForm } from "react-hook-form";

type FormType = {
  phoneNumber: string;
};

function BuyForm({
  open,
  product,
  onCancel,
}: {
  open: boolean;
  product: any;
  onCancel: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormType>();
  const onSubmit = async (data: FormType) => {
    const payment = await createPaymentLink(product.id, data.phoneNumber);
    // console.log(payment);
    window.location = payment.url;
  };
  return (
    <>
      {open && (
        <div className="fixed top-0 bottom-0 left-0 right-0 bg-black/30 z-10 flex items-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white p-2 m-2 w-full flex flex-col gap-3"
          >
            <div onClick={onCancel}>{"<- Cancelar"}</div>
            <div key={product.id} className="shadow p-2 m-1">
              <div className="flex items-center">
                <img src={product.image_url} width={50} height={50} alt="" />
                {product.name}
              </div>
              <div>{product.description}</div>
            </div>
            <input
              {...register("phoneNumber")}
              className="w-full p-2 border rounded"
              type="text"
              placeholder="número de teléfono"
              required
            />
            {isSubmitting ? (
              <input
                type="submit"
                value="Generando enlace de pago"
                disabled
                className="w-full bg-blue-500 text-white rounded mt-1 p-1"
              />
            ) : (
              <input
                type="submit"
                value="Pagar recarga"
                className="w-full bg-blue-500 text-white rounded mt-1 p-1"
              />
            )}
          </form>
        </div>
      )}
    </>
  );
}

export default BuyForm;
