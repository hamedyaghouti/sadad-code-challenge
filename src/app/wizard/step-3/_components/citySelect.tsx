import { getCities } from "@/services/getCities";
import { City } from "@/types/city";
import React, { useCallback, useEffect, useState } from "react";
import Select from "@/components/Select";

const useCitySelect = (countryId: string) => {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleGetCities = useCallback((countryId: string) => {
    if (!countryId) return;

    setLoading(true);
    setError("");
    getCities(countryId)
      .then((res) => {
        setCities(res.data);
      })
      .catch(() => {
        setError("Failed to get cities. please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    handleGetCities(countryId);
  }, [handleGetCities, countryId]);

  return {
    cities,
    loading,
    error,
    handleGetCities,
  };
};

export default function CitySelect({
  countryId,
  onChange,
  value,
  isLoading = false,
  error: errorProp = "",
  disabled = false,
}: {
  countryId: string;
  onChange: (value: string) => void;
  value: string;
  isLoading?: boolean;
  error?: string;
  disabled?: boolean;
}) {
  const { cities, loading, error, handleGetCities } = useCitySelect(countryId);

  if (error) {
    return (
      <div className="flex items-center justify-center h-10 gap-2">
        <span className="text-sm text-red-500">{error}</span>
        <button
          onClick={() => handleGetCities(countryId)}
          className="bg-red-500 text-white p-2 rounded-md cursor-pointer hover:bg-red-600 transition-all"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <Select
      id="city"
      name="city"
      disabled={!countryId || disabled}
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
        Select City
      </option>
      {cities.map((item) => (
        <option key={item.id} value={item.id} selected={value === item.id}>
          {item.name}
        </option>
      ))}
    </Select>
  );
}
