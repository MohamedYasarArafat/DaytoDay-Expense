import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-gray-50 px-6">
      {/* Error Code */}
      <h1 className="text-9xl font-extrabold text-gray-300">404</h1>

      {/* Message */}
      <p className="mt-4 text-2xl font-semibold text-gray-700">
        Oops! Page not found
      </p>
      <p className="mt-2 text-gray-500 text-center max-w-md">
        The page you’re looking for doesn’t exist or has been moved.
      </p>

      {/* Action Buttons */}
      {/* <div className="mt-6 flex gap-4">
        <Link
          to="/"
          className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
        >
          Go Home
        </Link>
        <Link
          to="/contact"
          className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
        >
          Contact Support
        </Link>
      </div> */}
    </div>
  );
}
