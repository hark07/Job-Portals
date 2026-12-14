import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 rounded-full bg-blue-50 p-5 text-blue-600">
        <SearchX size={42} />
      </div>

      <h1 className="text-5xl font-bold text-gray-900">404</h1>

      <h2 className="mt-3 text-2xl font-bold text-gray-800">Page not found</h2>

      <p className="mt-3 max-w-md text-gray-500">
        Sorry, we couldn't find the page you're looking for. It may have been
        moved or deleted.
      </p>

      <Link
        to="/"
        className="mt-7 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Back to Homepage
      </Link>
    </div>
  );
}
