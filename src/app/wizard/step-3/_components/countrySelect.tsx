import Select from "@/components/Select";
import { getCountries } from "@/services/getCountries";
import { Country } from "@/types/country";
import React, { useCallback, useEffect, useState } from "react";

const useCountrySelect = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleGetCountries = useCallback(() => {
    setLoading(true);
    setError("");
    getCountries()
      .then((res) => {
        setCountries(res.data);
      })
      .catch(() => {
        setError("Failed to get countries. please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    handleGetCountries();
  }, [handleGetCountries]);

  return {
    countries,
    loading,
    error,
    handleGetCountries,
  };
};

export default function CountrySelect({
  onChange,
  value,
  isLoading = false,
  error: errorProp = "",
  disabled = false,
}: {
  onChange: (value: string) => void;
  value: string;
  isLoading?: boolean;
  error?: string;
  disabled?: boolean;
}) {
  const { countries, loading, error, handleGetCountries } = useCountrySelect();

  if (error) {
    return (
      <div className="flex items-center justify-center h-10 gap-2">
        <span className="text-sm text-red-500">{error}</span>
        <button
          onClick={handleGetCountries}
          className="bg-red-500 text-white p-2 rounded-md cursor-pointer hover:bg-red-600 transition-all"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <Select
      id="country"
      name="country"
      disabled={disabled}
      required
      onChange={(e) => {
        const value = e.target.value;
        onChange(value);
      }}
      value={value}
      error={errorProp}
      isLoading={loading || isLoading}
    >
      <option value="" selected={value === ""}>
        Select Country
      </option>
      {countries.map((item) => (
        <option key={item.id} value={item.id} selected={value === item.id}>
          {item.name}
        </option>
      ))}
    </Select>
  );
}
