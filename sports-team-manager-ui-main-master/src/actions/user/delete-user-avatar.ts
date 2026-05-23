"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteUserAvatar = async (id: string): Promise<Result<any>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/user/user-avatar/${id}`
    );
    revalidatePath(routes.team.details(id));
    return response.data;
  } catch (e: any) {
    return {
      status: false,
      data: null,
      message: e?.response?.data?.message || "Unexpected error",
      fieldErrors: e?.response?.data?.fieldErrors,
    };
  }
};
