import { Country } from "@/types/country";
import { axiosInstance } from "@/utils/axiosInstance";

export const getCountries = () => {
  return axiosInstance
    .get<{ data: Country[] }>("/countries")
    .then((res) => res.data);
};
