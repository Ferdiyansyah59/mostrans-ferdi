"use client";

import { useState } from "react";

export default function DropDownLocation({
  options = [],
  value,
  onChange,
  placeholder = "-- Pilih Lokasi --",
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full animate-in slide-in-from-left-2 duration-200">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent flex items-center justify-between hover:border-blue-500 transition outline-none focus:ring-2 focus:ring-blue-500"
      >
        <span
          className={value ? "text-black dark:text-white" : "text-gray-500"}
        >
          {value || placeholder}
        </span>

        <svg
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-[100] mt-2 w-full bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-100 origin-top">
          <ul className="max-h-60 overflow-y-auto p-1 custom-scrollbar">
            {options.map((locName, idx) => (
              <li
                key={idx}
                onClick={() => {
                  onChange(locName);
                  setIsOpen(false);
                }}
                className={`px-4 py-2.5 rounded-lg text-sm cursor-pointer flex items-center gap-2 transition-colors
                  ${
                    value === locName
                      ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-700"
                  }`}
              >
                <span>📍</span>
                {locName}{" "}
                {value === locName && (
                  <span className="ml-auto text-blue-500">✓</span>
                )}
              </li>
            ))}

            {options.length === 0 && (
              <li className="px-4 py-8 text-center text-gray-500 text-sm">
                Tidak ada data.
              </li>
            )}
          </ul>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-2">
        *List ini diambil dari API + lokasi buatanmu.
      </p>
    </div>
  );
}
