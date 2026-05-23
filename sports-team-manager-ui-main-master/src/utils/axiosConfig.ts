// axiosInterceptorInstance.js

import { authOptions } from "@/app/api/auth/[...nextauth]/auth-options";
import axios from "axios";
import { getServerSession } from "next-auth";

const axiosInterceptorInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInterceptorInstance.interceptors.request.use(
  async (request) => {
    const session = await getServerSession(authOptions);
    if (session) {
      request.headers.Authorization = `Bearer ${session.token}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInterceptorInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInterceptorInstance;
