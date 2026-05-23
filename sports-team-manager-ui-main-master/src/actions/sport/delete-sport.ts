"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { Sport } from "@/types/sport";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteSport = async (ids: string[]): Promise<Result<Sport>> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/sport?ids=${queryString}`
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
