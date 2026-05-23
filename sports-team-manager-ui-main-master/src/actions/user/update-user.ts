"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { User } from "@/types/user";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateUser = async (
  id: string,
  data: FormData
): Promise<Result<User>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/user/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.user.home);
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
