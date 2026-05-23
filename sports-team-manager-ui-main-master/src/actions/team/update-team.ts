"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import { Team } from "@/types/team";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateTeam = async (
  id: string,
  data: FormData
): Promise<Result<Team>> => {
  try {
    const response = await axiosInterceptorInstance.put(`/team/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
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
