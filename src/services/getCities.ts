import { City } from "@/types/city";
import { axiosInstance } from "@/utils/axiosInstance";

export const getCities = (countryId: string) => {
  return axiosInstance
    .get<{ data: City[] }>(`/cities/${countryId}`)
    .then((res) => res.data);
};
