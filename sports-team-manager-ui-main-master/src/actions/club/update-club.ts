"use server";

import { routes } from "@/config/routes";
import { Club } from "@/types/club";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateClub = async (
  id: string,
  data: FormData
): Promise<Result<Club>> => {
  try {
    const response = await axiosInterceptorInstance.patch(`/club/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    revalidatePath(routes.club.home);
    revalidatePath(routes.team.home);
    return response.data;
  } catch (error) {
    return {
      status: false,
      data: null,
      message: "Failed to update club",
    };
  }
};
