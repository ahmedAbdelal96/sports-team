"use server";

import { routes } from "@/config/routes";
import { Contract } from "@/types/contract";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteContract = async (
  ids: string[],
  userId: string
): Promise<Result<Contract>> => {
  try {
    const queryString = Array.isArray(ids) ? ids.join(",") : ids;
    const response = await axiosInterceptorInstance.delete(
      `/contracts?ids=${queryString}`
    );
    revalidatePath(routes.user.details(userId));

    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to delete contract",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
