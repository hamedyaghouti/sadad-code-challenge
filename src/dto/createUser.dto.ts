import { User } from "@/types/user";
import type { WizardStore } from "@/stores/wizard.store";
import { Gender } from "@/types/gender";

type Parameters = Pick<WizardStore, "basicInfo" | "additionalInfo" | "address">;

export function createUserDto({
  basicInfo,
  additionalInfo,
  address,
}: Parameters): Omit<User, "id"> {
  return {
    firstName: basicInfo.firstName,
    lastName: basicInfo.lastName,
    email: basicInfo.email,
    age: additionalInfo.age ?? 0,
    gender: additionalInfo.gender as Gender,
    occupation: additionalInfo.occupation,
    country: address.country,
    city: address.city,
    detailedAddress: address.detailedAddress,
  };
}
