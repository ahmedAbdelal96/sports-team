"use server";

import { routes } from "@/config/routes";
import { Certificate } from "@/types/certificate";
import { Result } from "@/types/response";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const updateCertificate = async (
  id: string,
  userId: string,
  data: FormData
): Promise<Result<Certificate>> => {
  try {
    const response = await axiosInterceptorInstance.put(
      `/certificates/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.user.details(userId));
    return response.data;
  } catch (error: any) {
    return {
      status: false,
      message: error.response.data.message || "Failed to update certificate",
      data: null,
      fieldErrors: error.response.data.fieldErrors,
    };
  }
};
