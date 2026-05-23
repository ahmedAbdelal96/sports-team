"use server";

import { routes } from "@/config/routes";
import { Profile } from "@/types/profile";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateProfile = async (
  id: string,
  data: FormData
): Promise<Result<Profile>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/profile/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.user.details(id));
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
