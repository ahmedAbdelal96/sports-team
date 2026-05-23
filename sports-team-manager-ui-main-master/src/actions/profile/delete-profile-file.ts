"use server";

import { routes } from "@/config/routes";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteProfileFile = async (
  id: string,
  attachmentUrl: string
): Promise<Result<any>> => {
  try {
    console.log(attachmentUrl);
    const response = await axiosInterceptorInstance.delete(
      `/profile/${id}/attachment`,
      {
        data: {
          attachmentUrl,
        },
      }
    );
    revalidatePath(routes.user.details(id));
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
