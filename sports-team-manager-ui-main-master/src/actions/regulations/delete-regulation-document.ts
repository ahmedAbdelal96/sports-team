"use server";

import { routes } from "@/config/routes";
import { Regulation } from "@/types/regulation";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteRegulationDocument = async (
  id: string,
  documentUrl: string
): Promise<Result<Regulation>> => {
  try {
    // Create a formData object
    const formData = new FormData();
    formData.append("document", documentUrl);

    // Send the request with the document URL
    const response = await axiosInterceptorInstance.delete(
      `/regulations/${id}/documents`,
      {
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    revalidatePath(routes.regulations.home);
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message,
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
