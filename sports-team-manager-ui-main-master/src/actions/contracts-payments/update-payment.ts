"use server";

import { routes } from "@/config/routes";
import { ContractPayment } from "@/types/contract-payment";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateContractPayment = async (
  id: string,
  data: FormData,
  userId: string
): Promise<Result<ContractPayment>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/contracts/payments/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.user.details(userId));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response.data.message || "Failed to update contract payment",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
