import { useRouteError } from "react-router-dom";

const Error = () => {
  const err = useRouteError();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 px-4 text-center">
      
      {/* Error Code */}
      <h1 className="text-6xl font-extrabold text-red-500 mb-4">
        {err?.status || "Error"}
      </h1>

      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Oops! Something went wrong 😵
      </h2>

      {/* Message */}
      <p className="text-gray-600 mb-6 max-w-md">
        {err?.statusText || err?.message || "Unexpected error occurred"}
      </p>

      {/* Back Button */}
      <a
        href="/"
        className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 hover:from-red-500 hover:to-orange-500 transition duration-300"
      >
        Go Back Home 🏠
      </a>

    </div>
  );
};

export default Error;
