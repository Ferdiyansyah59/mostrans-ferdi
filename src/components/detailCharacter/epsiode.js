import { Calendar, Tv } from "lucide-react";

function Episode({ data }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Tv size={18} /> Episodes Appearance
        </h3>
        <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-zinc-800 rounded-md">
          Total: {data.episode.length}
        </span>
      </div>

      <div className="border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden">
        <div className="max-h-[300px] overflow-y-auto divide-y divide-gray-100 dark:divide-zinc-800 bg-white dark:bg-zinc-950 p-2 custom-scrollbar">
          {data.episode.map((ep, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-zinc-900 transition rounded-lg"
            >
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">
                  {ep.name}
                </span>
                <span className="text-xs text-white lg:text-gray-500 flex items-center gap-1 mt-0.5">
                  <Calendar size={10} /> {ep.air_date}
                </span>
              </div>
              <span className="text-xs font-mono font-bold bg-gray-100 dark:bg-zinc-800 px-2 py-1 rounded text-gray-600 dark:text-gray-400">
                {ep.episode}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Episode;
