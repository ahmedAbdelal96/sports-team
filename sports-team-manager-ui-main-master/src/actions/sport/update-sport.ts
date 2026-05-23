"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { Sport } from "@/types/sport";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateSport = async (
  id: string,
  data: FormData
): Promise<Result<Sport>> => {
  try {
    const response = await axiosInterceptorInstance.patch(
      `/sport/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.sport.home);
    revalidatePath(routes.club.home);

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
