import axios from "axios";
import type { AxiosType } from "../../@types";

export const useAxios = () => {
  const request = ({ url, method = "GET", header, param, body }: AxiosType) => {
    // LocalStorage'dan tokenni olamiz (Admin qismi uchun kerak bo'lishi mumkin)
    const token = localStorage.getItem("token");

    return axios({
      url: `${import.meta.env.VITE_BASE_URL}/${url}`,
      method,
      data: body,
      // MUHIM: Cookie'lar backend'ga borishi uchun shart!
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
        // Agar localStorage'da token bo'lsa uni yuboradi, bo'lmasa cookie o'zi avtomat ketadi
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...header,
      },
      params: {
        ...param,
      },
    })
      .then((res) => res)
      .catch((error) => {
        if (error.response?.status === 401) {
          // 401 xatosi bo'lganda login sahifasiga yo'naltirish mantiqi
          console.error("Sessiya muddati tugagan yoki ruxsat yo'q");
        }
        throw error;
      });
  };
  return request;
};
