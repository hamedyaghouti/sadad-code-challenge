import Select from "@/components/Select";
import { Gender } from "@/types/gender";
import React from "react";

export default function GenderSelect({
  onChange,
  value,
  isLoading = false,
  error = "",
}: {
  onChange: (value: Gender | null) => void;
  value: Gender | null;
  isLoading?: boolean;
  error?: string;
}) {
  return (
    <Select
      id="gender"
      name="gender"
      required
      onChange={(e) => {
        const value = e.target.value || null;
        onChange(value as Gender | null);
      }}
      value={value ?? ""}
      error={error}
      isLoading={isLoading}
    >
      <option value="" selected={value === null}>
        Select Gender
      </option>
      {Object.values(Gender).map((item) => (
        <option key={item} value={item} selected={value === item}>
          {item}
        </option>
      ))}
    </Select>
  );
}
