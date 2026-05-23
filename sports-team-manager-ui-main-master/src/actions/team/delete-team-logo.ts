"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteTeamLogo = async (id: string): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/team/team-logo/${id}`
    );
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
