"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function ProgressBar({
  className = "",
}: {
  className?: string;
}) {
  const pathname = usePathname();
  const step =
    pathname === "/wizard/step-1"
      ? 1
      : pathname === "/wizard/step-2"
      ? 2
      : pathname === "/wizard/step-3"
      ? 3
      : 0;

  return (
    <div className={`w-full flex items-center px-4 pt-2 pb-4 ${className}`}>
      <Link
        href="/wizard/step-1"
        className={`border-2 border-blue-500 rounded-full ${
          step === 1 ? "p-1" : ""
        }`}
      >
        <div className="relative h-10 w-10 rounded-full bg-blue-500 p-2 flex items-center justify-center text-white">
          {step === 1 ? (
            <span className="text-[20px] font-bold">1</span>
          ) : (
            <CheckIcon />
          )}
          <div
            className={`absolute text-[12px] -bottom-[90%] whitespace-nowrap left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500 ${
              step === 1 ? "font-bold" : ""
            }`}
          >
            Base info
          </div>
        </div>
      </Link>
      <div className="flex-1 h-[2px] bg-blue-500" />
      <Link
        href="/wizard/step-2"
        className={`border-2 border-blue-500 rounded-full ${
          step === 2 ? "p-1" : ""
        }`}
      >
        <div
          className={`relative h-10 w-10 rounded-full bg-blue-500 p-2 flex items-center justify-center ${
            step < 2 ? "bg-white text-blue-500" : "bg-blue-500 text-white"
          }`}
        >
          {step <= 2 ? (
            <span className="text-[20px] font-bold">2</span>
          ) : (
            <CheckIcon />
          )}
          <div
            className={`absolute text-[12px] -bottom-[90%] whitespace-nowrap left-1/2 -translate-x-1/2 -translate-y-1/2 ${
              step === 2 ? "font-bold" : ""
            } ${step < 2 ? "text-gray-900" : "text-blue-500"}`}
          >
            Additional info
          </div>
        </div>
      </Link>
      <div className="flex-1 h-[2px] bg-blue-500" />
      <Link
        href="/wizard/step-3"
        className={`border-2 border-blue-500 rounded-full ${
          step === 3 ? "p-1" : ""
        }`}
      >
        <div
          className={`relative h-10 w-10 rounded-full p-2 flex items-center justify-center ${
            step < 3 ? "bg-white text-blue-500" : "bg-blue-500 text-white"
          }`}
        >
          <span className="text-[20px] font-bold">3</span>
          <div
            className={`absolute text-[12px] -bottom-[90%] whitespace-nowrap left-1/2 -translate-x-1/2 -translate-y-1/2 ${
              step === 3 ? "font-bold text-blue-500" : "text-gray-900"
            }`}
          >
            Address info
          </div>
        </div>
      </Link>
    </div>
  );
}

const CheckIcon = ({ className }: { className?: string }) => {
  return (
    <svg viewBox="0 0 640 640" className={`fill-white ${className}`}>
      <path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z" />
    </svg>
  );
};
