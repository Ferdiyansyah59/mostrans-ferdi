import { Globe, MapPin } from "lucide-react";

function LocationInfo({ data, isCustom, location }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs font-bold uppercase tracking-wider">
          <Globe size={14} /> Origin
        </div>
        <p className="text-lg font-semibold text-gray-900 dark:text-white">
          {data.origin.name}
        </p>
        <p className="text-sm text-white lg:text-gray-500">
          Dimension: {data.origin.dimension || "Unknown"}
        </p>
      </div>

      <div className="p-4 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-2 mb-2 text-gray-400 text-xs font-bold uppercase tracking-wider">
          <MapPin size={14} /> Current Location
        </div>
        <p className="text-lg font-semibold text-gray-900 dark:text-white">
          {location}
        </p>
        <p className="text-sm text-white lg:text-gray-500">
          Dimension: {data.location.dimension || "Unknown"}
        </p>
      </div>
    </div>
  );
}

export default LocationInfo;
