import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            Welcome to User Management
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
            Create and manage user profiles with our intuitive wizard interface.
            Get started by creating a new user account.
          </p>
        </div>

        <div className="pt-4">
          <Link href="/wizard/step-1" className="inline-block">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 min-w-[200px]">
              Create New User
            </button>
          </Link>
        </div>

        <div className="pt-8 space-y-2 text-sm text-gray-500 dark:text-gray-400">
          <p>Follow the simple steps to create your user profile</p>
        </div>
      </main>
    </div>
  );
}
