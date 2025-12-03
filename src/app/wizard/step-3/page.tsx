"use client";
import React, { useState } from "react";
import Field from "@/components/Field";
import { useWizardStore } from "@/stores/wizard.store";
import Button from "@/components/Button";
import CountrySelect from "./_components/countrySelect";
import CitySelect from "./_components/citySelect";
import Textarea from "@/components/Textarea";
import { createUserDto } from "@/dto/createUser.dto";
import { createUserApi } from "@/services/createUser";
import { useRouter } from "next/navigation";
import { User } from "@/types/user";

const usePage = () => {
  const router = useRouter();
  const { address, setAddress, basicInfo, additionalInfo, resetForm } =
    useWizardStore();
  const setUser = useWizardStore((state) => state.setUser);
  const hydrationComplete = useWizardStore((state) => state.hydrationComplete);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    country: "",
    city: "",
    detailedAddress: "",
    submitting: "",
  });

  const handleCreateUser = (user: Omit<User, "id">) => {
    setLoading(true);
    createUserApi(user)
      .then(({ data }) => {
        setUser(data);
        resetForm();
        router.push("/user/success");
      })
      .catch(() => {
        setErrors((prev) => ({
          ...prev,
          submitting: "Failed to create user. please try again.",
        }));
      })
      .finally(() => setLoading(false));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const countryError = !address.country ? "Country is required" : "";
    const cityError = !address.city ? "City is required" : "";
    const detailedAddressError = !address.detailedAddress
      ? "Detailed Address is required"
      : "";

    if (countryError || cityError || detailedAddressError) {
      setErrors((prev) => ({
        ...prev,
        country: countryError,
        city: cityError,
        detailedAddress: detailedAddressError,
      }));
      return;
    }

    if (
      !basicInfo.firstName ||
      !basicInfo.lastName ||
      !basicInfo.email ||
      !additionalInfo.age ||
      !additionalInfo.gender ||
      !additionalInfo.occupation
    ) {
      setErrors((prev) => ({
        ...prev,
        submitting: "Please fill in all fields.",
      }));
      return;
    }

    const modifiedUserData = createUserDto({
      basicInfo,
      additionalInfo,
      address,
    });

    handleCreateUser(modifiedUserData);
  };

  return {
    handleSubmit,
    errors,
    address,
    setAddress,
    hydrationComplete,
    loading,
  };
};

export default function Page() {
  const {
    handleSubmit,
    errors,
    address,
    setAddress,
    hydrationComplete,
    loading,
  } = usePage();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field
        label="Country"
        inputId="country"
        required
        isLoading={!hydrationComplete}
      >
        <CountrySelect
          disabled={loading}
          value={address.country}
          isLoading={!hydrationComplete}
          onChange={(country) => setAddress({ ...address, country, city: "" })}
          error={errors.country}
        />
      </Field>
      <Field
        label="City"
        inputId="city"
        required
        isLoading={!hydrationComplete}
      >
        <CitySelect
          disabled={loading}
          value={address.city}
          isLoading={!hydrationComplete}
          onChange={(city) => setAddress({ ...address, city })}
          countryId={address.country}
          error={errors.city}
        />
      </Field>
      <Field
        label="Detailed Address"
        inputId="detailedAddress"
        required
        isLoading={!hydrationComplete}
      >
        <Textarea
          required
          error={errors.detailedAddress}
          id="detailedAddress"
          name="detailedAddress"
          placeholder="123 Main St"
          value={address.detailedAddress}
          onChange={(e) =>
            setAddress({ ...address, detailedAddress: e.target.value })
          }
          rows={3}
          disabled={loading}
          isLoading={!hydrationComplete}
        />
      </Field>
      <div className="mt-10">
        {errors.submitting && (
          <p className="rounded-md border-red-500 bg-red-100 px-2 py-1 text-[12px] text-red-500 mb-2">
            {errors.submitting}
          </p>
        )}
        <Button disabled={!hydrationComplete || loading} type="submit">
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}
