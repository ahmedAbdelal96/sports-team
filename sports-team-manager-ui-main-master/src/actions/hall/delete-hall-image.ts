"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteHallImage = async (
  id: string,
  imageUrl: string
): Promise<Result<string>> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/hall/${id}/image`,
      {
        data: {
          imageUrl,
        },
      }
    );
    revalidatePath(routes.hall.edit(id));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to delete hall image",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
