"use client";

import Link from "next/link";
import ImageComponent from "./micro/ImageComponent";

export default function CharacterList({ data, location }) {
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-5 xl:gap-10 xl:grid-cols-2 2xl:grid-cols-3">
      {data.map((char, index) => (
        <Link
          href={`/detail-character/${char.id}`}
          key={char.id}
          className="group cursor-pointer transition-all duration-300 hover:-translate-y-1"
        >
          <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-3 rounded-lg grid grid-cols-[100px_1fr] sm:grid-cols-[150px_1fr] gap-4 shadow-sm hover:shadow-md hover:border-blue-500/50 transition-all">
            <div className="relative overflow-hidden rounded-md h-full">
              <ImageComponent
                src={char.image}
                alt={char.name}
                priority={index < 4}
                className="h-full w-full"
                imageStyle="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col justify-between py-1">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight mb-1">
                  {char.name}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full w-fit">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        char.status === "Alive"
                          ? "bg-green-500"
                          : char.status === "Dead"
                          ? "bg-red-500"
                          : "bg-gray-400"
                      } animate-pulse`}
                    ></span>
                    <span className="text-[10px] uppercase tracking-wide font-medium text-gray-600 dark:text-gray-300">
                      {char.status}
                    </span>
                  </div>
                  <span className="text-xs text-gray-300 border border-gray-200 dark:border-zinc-700 px-2 py-0.5 rounded-full">
                    {char.species}
                  </span>
                </div>
                <div className="text-xs">
                  <p className="text-gray-500 dark:text-gray-400 mb-0.5">
                    Last known location:
                  </p>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-blue-400 transition-colors break-word">
                    {location?.[char.id] || char.location.name}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex justify-end">
                <span className="text-xs font-medium text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Show Detail
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
