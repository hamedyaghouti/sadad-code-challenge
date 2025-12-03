"use client";
import React, { useState } from "react";
import Field from "@/components/Field";
import { useWizardStore } from "@/stores/wizard.store";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Input from "@/components/Input";
import GenderSelect from "./_componets/genderSelect";
import { toEnglishDigits } from "@/utils/helpers";

const usePage = () => {
  const { additionalInfo, setAdditionalInfo } = useWizardStore();
  const hydrationComplete = useWizardStore((state) => state.hydrationComplete);
  const router = useRouter();
  const [errors, setErrors] = useState({
    age: "",
    gender: "",
    occupation: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const ageError = !additionalInfo.age
      ? "Age is required"
      : isNaN(+additionalInfo.age)
      ? "Invalid age"
      : +additionalInfo.age < 1
      ? "Age must be greater than 0"
      : "";
    const genderError = !additionalInfo.gender ? "Gender is required" : "";
    const occupationError = !additionalInfo.occupation
      ? "Occupation is required"
      : "";

    if (ageError || genderError || occupationError) {
      setErrors({
        age: ageError,
        gender: genderError,
        occupation: occupationError,
      });
      return;
    }

    router.push("/wizard/step-3");
  };

  return {
    handleSubmit,
    errors,
    additionalInfo,
    setAdditionalInfo,
    hydrationComplete,
  };
};

export default function Page() {
  const {
    handleSubmit,
    errors,
    additionalInfo,
    setAdditionalInfo,
    hydrationComplete,
  } = usePage();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Age" inputId="age" required isLoading={!hydrationComplete}>
        <Input
          isLoading={!hydrationComplete}
          type="text"
          id="age"
          name="age"
          value={toEnglishDigits(additionalInfo.age?.toString() ?? "")}
          onChange={(e) => {
            const value = toEnglishDigits(e.target.value);
            if (!isNaN(+value)) {
              setAdditionalInfo({ ...additionalInfo, age: +value });
            }
          }}
          required
          error={errors.age}
        />
      </Field>
      <Field
        label="Gender"
        inputId="gender"
        required
        isLoading={!hydrationComplete}
      >
        <GenderSelect
          value={additionalInfo.gender}
          isLoading={!hydrationComplete}
          onChange={(gender) =>
            setAdditionalInfo({ ...additionalInfo, gender })
          }
          error={errors.gender}
        />
      </Field>
      <Field
        label="Occupation"
        inputId="occupation"
        required
        isLoading={!hydrationComplete}
      >
        <Input
          isLoading={!hydrationComplete}
          type="text"
          id="occupation"
          name="occupation"
          placeholder="Software Engineer"
          value={additionalInfo.occupation}
          onChange={(e) =>
            setAdditionalInfo({ ...additionalInfo, occupation: e.target.value })
          }
          required
          error={errors.occupation}
        />
      </Field>
      <div className="mt-10">
        <Button disabled={!hydrationComplete} type="submit">
          Next
        </Button>
      </div>
    </form>
  );
}
