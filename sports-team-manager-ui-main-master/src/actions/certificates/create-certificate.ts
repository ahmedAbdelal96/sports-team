"use server";

import { routes } from "@/config/routes";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const createCertificate = async (
  userId: string,
  data: FormData
): Promise<any> => {
  try {
    const response = await axiosInterceptorInstance.post(
      `/certificates`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    revalidatePath(routes.user.details(userId));
    return response.data;
  } catch (error) {
    throw error;
  }
};
