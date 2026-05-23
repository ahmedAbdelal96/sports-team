"use server";

import { routes } from "@/config/routes";
import { ContractPayment } from "@/types/contract-payment";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteContractPayment = async (
  ids: string[],
  userId: string
): Promise<Result<ContractPayment>> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/contracts/payments?ids=${queryString}`
    );
    revalidatePath(routes.user.details(userId));

    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response.data.message || "Failed to delete contract payment",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
