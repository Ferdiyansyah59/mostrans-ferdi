import { Edit3 } from "lucide-react";

function AssignButton({ onClick }) {
  return (
    <div className="absolute -top-16 right-0 md:top-6 md:right-6">
      <button
        onClick={onClick}
        className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 hover:border-blue-500 dark:hover:border-blue-500 text-sm font-medium rounded-lg shadow-sm transition-all group"
      >
        <Edit3
          size={16}
          className="text-gray-500 group-hover:text-blue-500 transition-colors"
        />
        <span className="text-xs md:text-base">Assign Location</span>
      </button>
    </div>
  );
}

export default AssignButton;
