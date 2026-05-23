"use server";

import { routes } from "@/config/routes";
import { Contract } from "@/types/contract";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteContractDocument = async (
  id: string,
  documentUrl: string,
  userId: string
): Promise<Result<Contract>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/contracts/${id}/document`,
      { data: { documentUrl } }
    );
    revalidatePath(routes.user.details(userId));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message:
        error.response.data.message || "Failed to delete contract document",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
