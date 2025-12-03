import React from "react";

export default function Skeleton() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto animate-pulse"></div>
          <div className="h-7 w-64 bg-gray-200 rounded-md mx-auto animate-pulse"></div>
          <div className="h-5 w-80 bg-gray-200 rounded-md mx-auto animate-pulse"></div>
        </div>

        <div className="border-t border-gray-200 pt-6 space-y-4">
          <div className="h-6 w-40 bg-gray-200 rounded-md animate-pulse mb-4"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(6)].map((_, index) => (
              <div key={index}>
                <div className="h-3 w-20 bg-gray-200 rounded-md animate-pulse mb-2"></div>
                <div className="h-5 w-full bg-gray-200 rounded-md animate-pulse"></div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="h-5 w-24 bg-gray-200 rounded-md animate-pulse mb-4"></div>
            <div className="space-y-3">
              {[...Array(3)].map((_, index) => (
                <div key={index}>
                  <div className="h-3 w-24 bg-gray-200 rounded-md animate-pulse mb-2"></div>
                  <div className="h-5 w-full bg-gray-200 rounded-md animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="h-3 w-16 bg-gray-200 rounded-md animate-pulse mb-2"></div>
            <div className="h-4 w-48 bg-gray-200 rounded-md animate-pulse"></div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="h-10 w-full bg-gray-200 rounded-md animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
