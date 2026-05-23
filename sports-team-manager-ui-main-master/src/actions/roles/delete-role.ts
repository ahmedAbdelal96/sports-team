"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteRole = async (ids: string[]): Promise<Result<string>> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/roles?ids=${queryString}`
    );
    revalidatePath(routes.role.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error?.response?.data?.message || "Unexpected error",
      fieldErrors: error?.response?.data?.fieldErrors,
    };
  }
};
