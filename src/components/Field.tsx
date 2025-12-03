import React from "react";

export default function Field({
  label,
  inputId,
  required,
  children,
  isLoading = false,
}: {
  label: string;
  inputId: string;
  required: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1">
        {!isLoading ? (
          <label htmlFor={inputId} className="text-[12px]">
            {label}
            {required && <span className="text-red-500">*</span>}
          </label>
        ) : (
          <div className="h-4 w-10 bg-gray-200 rounded-md animate-pulse"></div>
        )}
      </div>
      {children}
    </div>
  );
}
