"use client";
import React, { useState } from "react";
import Field from "@/components/Field";
import { useWizardStore } from "@/stores/wizard.store";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Input from "@/components/Input";
import { isEnglishCharacter, isValidEmail } from "@/utils/helpers";

const usePage = () => {
  const { basicInfo, setBasicInfo } = useWizardStore();
  const hydrationComplete = useWizardStore((state) => state.hydrationComplete);
  const router = useRouter();
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const firstnameError = !basicInfo.firstName
      ? "Firstname is required"
      : !isEnglishCharacter(basicInfo.firstName)
      ? "Invalid firstname"
      : "";
    const lastnameError = !basicInfo.lastName
      ? "Lastname is required"
      : !isEnglishCharacter(basicInfo.lastName)
      ? "Invalid lastname"
      : "";
    const emailError = !basicInfo.email
      ? "Email is required"
      : !isValidEmail(basicInfo.email)
      ? "Invalid email"
      : "";

    if (firstnameError || lastnameError || emailError) {
      setErrors({
        firstName: firstnameError,
        lastName: lastnameError,
        email: emailError,
      });
      return;
    }

    router.push("/wizard/step-2");
  };

  return {
    handleSubmit,
    errors,
    basicInfo,
    setBasicInfo,
    hydrationComplete,
  };
};

export default function Page() {
  const { handleSubmit, errors, basicInfo, setBasicInfo, hydrationComplete } =
    usePage();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field
        label="First Name"
        inputId="firstName"
        required
        isLoading={!hydrationComplete}
      >
        <Input
          isLoading={!hydrationComplete}
          type="text"
          id="firstName"
          name="firstName"
          placeholder="John"
          value={basicInfo.firstName}
          onChange={(e) =>
            setBasicInfo({ ...basicInfo, firstName: e.target.value })
          }
          required
          error={errors.lastName}
        />
      </Field>
      <Field
        label="Last Name"
        inputId="lastName"
        required
        isLoading={!hydrationComplete}
      >
        <Input
          isLoading={!hydrationComplete}
          type="text"
          id="lastName"
          name="lastName"
          placeholder="Doe"
          value={basicInfo.lastName}
          onChange={(e) =>
            setBasicInfo({ ...basicInfo, lastName: e.target.value })
          }
          required
          error={errors.lastName}
        />
      </Field>
      <Field
        label="Email"
        inputId="email"
        required
        isLoading={!hydrationComplete}
      >
        <Input
          isLoading={!hydrationComplete}
          type="email"
          id="email"
          name="email"
          placeholder="example@example.com"
          value={basicInfo.email}
          onChange={(e) =>
            setBasicInfo({ ...basicInfo, email: e.target.value })
          }
          required
          error={errors.email}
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
