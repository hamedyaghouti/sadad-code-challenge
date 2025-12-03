import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  isLoading?: boolean;
  error?: string;
}

export default function Input({
  className,
  isLoading = false,
  error = "",
  ...rest
}: InputProps) {
  return isLoading ? (
    <div className="h-10 w-full bg-gray-200 rounded-md animate-pulse" />
  ) : (
    <div>
      <input
        {...rest}
        className={`w-full p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed ${
          error
            ? "border-red-500 bg-red-50 text-red-500 border-2"
            : "border-gray-300 border"
        } ${className}`}
      />
      {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
    </div>
  );
}
