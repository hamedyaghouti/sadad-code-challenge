import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
}

export default function Button({ className, children, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      className={`w-full bg-blue-500 text-white p-2 rounded-md cursor-pointer hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
