import React from "react";
import ProgressBar from "@/app/wizard/_components/ProgressBar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-white text-gray-800 w-[min(100%,400px)] px-6 pt-4 pb-6 rounded-2xl shadow-[0_0_10px_0_rgba(0,0,0,0.1)]">
        {/* <h1 className="text-2xl font-bold text-center">Wizard</h1> */}
        <ProgressBar className="mt-2! mb-4!" />
        {children}
      </div>
    </div>
  );
}
