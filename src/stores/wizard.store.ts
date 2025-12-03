import { create } from "zustand";
import { Gender } from "@/types/gender";
import { persist, createJSONStorage } from "zustand/middleware";
import { User } from "@/types/user";

export interface WizardStore {
  basicInfo: {
    firstName: string;
    lastName: string;
    email: string;
  };
  additionalInfo: {
    age: number | null;
    gender: Gender | null;
    occupation: string;
  };
  address: {
    country: string;
    city: string;
    detailedAddress: string;
  };
  user: User | null;
  hydrationComplete: boolean;
  setBasicInfo: (basicInfo: {
    firstName: string;
    lastName: string;
    email: string;
  }) => void;
  setAdditionalInfo: (additionalInfo: {
    age: number | null;
    gender: Gender | null;
    occupation: string;
  }) => void;
  setAddress: (address: {
    country: string;
    city: string;
    detailedAddress: string;
  }) => void;
  resetForm: () => void;
  setUser: (user: User | null) => void;
}

export const useWizardStore = create<WizardStore>()(
  persist(
    (set) => ({
      basicInfo: {
        firstName: "",
        lastName: "",
        email: "",
      },
      additionalInfo: {
        age: null,
        gender: null,
        occupation: "",
      },
      address: {
        country: "",
        city: "",
        detailedAddress: "",
      },
      user: null,
      hydrationComplete: false,
      setBasicInfo: (basicInfo) => set({ basicInfo: basicInfo }),
      setAdditionalInfo: (additionalInfo) =>
        set({ additionalInfo: additionalInfo }),
      setAddress: (address) => set({ address: address }),
      resetForm: () =>
        set({
          basicInfo: { firstName: "", lastName: "", email: "" },
          additionalInfo: { age: null, gender: null, occupation: "" },
          address: { country: "", city: "", detailedAddress: "" },
        }),
      setUser: (user) => set({ user: user }),
    }),
    {
      name: "wizard",
      storage: createJSONStorage(() => sessionStorage),
      onRehydrateStorage: () => {
        function updateHydrationComplete() {
          useWizardStore.setState({ hydrationComplete: true });
        }
        setTimeout(updateHydrationComplete, 0);
      },
    }
  )
);
