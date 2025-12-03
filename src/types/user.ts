import { Gender } from "./gender";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: Gender;
  occupation: string;
  country: string;
  city: string;
  detailedAddress: string;
};
