import { User, Fingerprint } from "lucide-react";

function CharacterInformation({ data }) {
  return (
    <div className="space-y-4 border-b border-gray-100 dark:border-zinc-800 pb-6">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
        {data.name}
      </h1>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-zinc-800 px-3 py-1 rounded-full border border-gray-200 dark:border-zinc-700">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              data.status === "Alive"
                ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                : data.status === "Dead"
                ? "bg-red-500"
                : "bg-gray-400"
            } animate-pulse`}
          ></span>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300">
            {data.status}
          </span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 dark:border-zinc-700 text-xs font-medium text-gray-600 dark:text-gray-300">
          <Fingerprint size={14} />
          {data.species}
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 dark:border-zinc-700 text-xs font-medium text-gray-600 dark:text-gray-300">
          <User size={14} />
          {data.gender}
        </div>

        {data.type && (
          <div className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium border border-blue-100 dark:border-blue-800">
            Type: {data.type}
          </div>
        )}
      </div>
    </div>
  );
}

export default CharacterInformation;
