"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteCampDocument = async (
  id: string,
  documentUrl: string
): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/camp/${id}/document`,
      { data: { documentUrl } }
    );
    revalidatePath(routes.camp.edit(id));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to delete camp document",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
