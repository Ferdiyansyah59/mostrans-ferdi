import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center mt-20">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
        404
      </h1>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
        Character Not Found
      </h2>
      <p className="text-gray-900 dark:text-white mb-8">
        The character you're looking for doesn't exist or has been moved.
      </p>
      <div className="space-x-4">
        <Link
          href="/"
          className="inline-block border border-gray-300 text-gray-900 dark:text-white px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
