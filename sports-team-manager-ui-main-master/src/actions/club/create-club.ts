"use server";

import { routes } from "@/config/routes";
import { Club } from "@/types/club";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createClub = async (data: FormData): Promise<Result<Club>> => {
  try {
    const response = await axiosInterceptorInstance.post(`/club`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.club.home);
    revalidatePath(routes.team.home);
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
