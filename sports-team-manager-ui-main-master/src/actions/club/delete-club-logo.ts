"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteClubLogo = async (id: string): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.delete(`/club/${id}/logo`);
    revalidatePath(routes.club.home);
    revalidatePath(routes.team.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      data: null,
      message: error.response.data.message,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
