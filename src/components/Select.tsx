import React from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  className?: string;
  isLoading?: boolean;
  error?: string;
  children: React.ReactNode;
}

export default function Select({
  className,
  isLoading = false,
  error = "",
  children,
  ...rest
}: SelectProps) {
  return isLoading ? (
    <div className="h-10 w-full bg-gray-200 rounded-md animate-pulse" />
  ) : (
    <div>
      <select
        className={`w-full p-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed ${
          error
            ? "border-2 border-red-500 bg-red-50 text-red-500"
            : "border-gray-300 border"
        } ${className}`}
        {...rest}
      >
        {children}
      </select>
      {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
    </div>
  );
}
