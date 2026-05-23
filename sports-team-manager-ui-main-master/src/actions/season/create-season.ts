"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { Season } from "@/types/season";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createSeason = async (data: any): Promise<Result<Season>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/season`, data);
    revalidatePath(routes.seasons.home);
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
