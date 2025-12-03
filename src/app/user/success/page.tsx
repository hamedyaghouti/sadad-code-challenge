"use client";
import { useWizardStore } from "@/stores/wizard.store";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import Button from "@/components/Button";
import Skeleton from "./_components/skeleton";

const useSuccessPage = () => {
  const router = useRouter();
  const { user, hydrationComplete, setUser } = useWizardStore();

  const handleNavigateToHome = () => {
    setUser(null);
    router.push("/");
  };

  useEffect(() => {
    if (hydrationComplete) {
      if (!user) {
        router.push("/");
      }
    }
  }, [user, hydrationComplete, router]);

  return {
    handleNavigateToHome,
    user,
    hydrationComplete,
  };
};

export default function SuccessPage() {
  const { handleNavigateToHome, user, hydrationComplete } = useSuccessPage();

  if (!hydrationComplete) {
    return <Skeleton />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg
              className="w-8 h-8 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">
            Registration Successful!
          </h1>
          <p className="text-gray-600">
            Your account has been created successfully.
          </p>
        </div>

        <div className="border-t border-gray-200 pt-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            User Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wide">
                First Name
              </label>
              <p className="text-gray-800 font-medium mt-1">{user.firstName}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wide">
                Last Name
              </label>
              <p className="text-gray-800 font-medium mt-1">{user.lastName}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wide">
                Email
              </label>
              <p className="text-gray-800 font-medium mt-1">{user.email}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wide">
                Age
              </label>
              <p className="text-gray-800 font-medium mt-1">{user.age}</p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wide">
                Gender
              </label>
              <p className="text-gray-800 font-medium mt-1 capitalize">
                {user.gender}
              </p>
            </div>
            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wide">
                Occupation
              </label>
              <p className="text-gray-800 font-medium mt-1">
                {user.occupation}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mt-4">
            <h3 className="text-md font-semibold text-gray-800 mb-4">
              Address
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wide">
                  Country
                </label>
                <p className="text-gray-800 font-medium mt-1">{user.country}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wide">
                  City
                </label>
                <p className="text-gray-800 font-medium mt-1">{user.city}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wide">
                  Detailed Address
                </label>
                <p className="text-gray-800 font-medium mt-1">
                  {user.detailedAddress}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mt-4">
            <label className="text-xs text-gray-500 uppercase tracking-wide">
              User ID
            </label>
            <p className="text-gray-600 text-sm font-mono mt-1">{user.id}</p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <Button
            onClick={handleNavigateToHome}
            className="w-full"
            type="button"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
