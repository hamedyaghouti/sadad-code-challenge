import React from "react";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  isLoading?: boolean;
  rows?: number;
  error?: string;
}

export default function Textarea({
  className,
  isLoading = false,
  rows = 3,
  error = "",
  ...rest
}: TextareaProps) {
  return isLoading ? (
    <div className="h-24 w-full bg-gray-200 rounded-md animate-pulse" />
  ) : (
    <div>
      <textarea
        rows={rows}
        className={`w-full p-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed ${
          error
            ? "border-2 border-red-500 bg-red-50 text-red-500"
            : "border-gray-300 border"
        } ${className}`}
        {...rest}
      />
      {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
    </div>
  );
}
