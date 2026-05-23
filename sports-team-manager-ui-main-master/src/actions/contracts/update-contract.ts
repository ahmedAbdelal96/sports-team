"use server";

import { routes } from "@/config/routes";
import { Contract } from "@/types/contract";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateContract = async (
  id: string,
  data: FormData,
  userId: string
): Promise<Result<Contract>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/contracts/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    revalidatePath(routes.user.details(id));

    revalidatePath(routes.user.details(userId));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to update contract",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
