"use server";

import { routes } from "@/config/routes";
import { Match } from "@/types/match";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createMatch = async (data: FormData): Promise<Result<Match>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/match`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.match.home);
    revalidatePath("/user", "layout");

    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response?.data?.message || "Failed to create match",
      data: null,
      fieldErrors: error.response?.data?.fieldErrors,
    };
  }
};
