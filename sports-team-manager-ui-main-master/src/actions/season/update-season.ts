"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { Season } from "@/types/season";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateSeason = async (
  id: string,
  data: any
): Promise<Result<Season>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/season/${id}`, data);
    revalidatePath(routes.seasons.home);
    return response.data;
  } catch (error) {
    return {
      status: false,
      data: null,
      message: "Failed to update season",
    };
  }
};
