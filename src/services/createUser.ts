import { axiosInstance } from "@/utils/axiosInstance";
import { User } from "@/types/user";

export const createUserApi = (user: Omit<User, "id">) => {
  return axiosInstance
    .post<{ data: User }>("/user", user)
    .then((res) => res.data);
};
