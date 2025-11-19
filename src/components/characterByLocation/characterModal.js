import { MapPin, Save, X } from "lucide-react";
import ImageComponent from "../micro/ImageComponent";
import Link from "next/link";

function CharacterModal({ isOpen, onClose, locationName, characters }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-zinc-900 w-full max-w-3xl rounded-2xl shadow-2xl border border-gray-200 dark:border-zinc-800 scale-100 animate-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-zinc-800 flex justify-between items-center bg-gray-50 dark:bg-zinc-900/50">
          <h3 className="text-sm md:text-lg font-bold flex items-center gap-2">
            <MapPin className="text-blue-500" size={20} />
            Character Location {locationName}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 min-h-[160px] max-h-[350px] md:max-h-[450px] xl:max-h-[300px] grid grid-cols-2 md:grid-cols-3 gap-5 overflow-scroll">
          {characters.map((item, idx) => (
            <Link
              href={`/detail-character/${item.id}`}
              key={idx}
              className="bg-white cursor-pointer h-fit dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-3 rounded-lg shadow-sm hover:shadow-md hover:border-blue-500/50"
            >
              <ImageComponent
                src={item.image}
                alt={item.name}
                priority={idx < 4}
                className="h-full w-full"
                imageStyle="object-cover h-full w-full"
              />

              <h3 className="text-xs md:text-lg font-semibold text-gray-900 dark:text-white py-2">
                {item.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CharacterModal;
