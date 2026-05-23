"use server";

import { routes } from "@/config/routes";
import { Match } from "@/types/match";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateMatch = async (
  id: string,
  data: FormData
): Promise<Result<Match>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/match/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.match.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to update match",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
