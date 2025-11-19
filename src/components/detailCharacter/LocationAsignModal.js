"use client";

import { useState, useEffect, useEffectEvent } from "react";
import { X, Save, MapPin, List, PlusCircle } from "lucide-react";
import { useQuery } from "@apollo/client/react";
import { GET_ALL_LOCATIONS } from "@/data/queries";
import DropDownLocation from "./micro/DropDownLocation";

const LAST_API_ID = 126;
const locationIds = Array.from({ length: LAST_API_ID }, (_, i) => i + 1);
export default function LocationAsignModal({
  isOpen,
  onClose,
  charId,
  charName,
  onUpdate,
}) {
  const [activeTab, setActiveTab] = useState("existing");

  const [selectedLocation, setSelectedLocation] = useState("");
  const [newLocationName, setNewLocationName] = useState("");
  const [error, setError] = useState("");
  const [combinedLocations, setCombinedLocations] = useState([]);

  const { data, loading } = useQuery(GET_ALL_LOCATIONS, {
    skip: !isOpen,
    variables: {
      ids: locationIds,
    },
  });

  const syncState = useEffectEvent((apiData) => {
    let storedCustoms =
      JSON.parse(localStorage.getItem("custom_locations")) || [];

    if (storedCustoms.length > 0 && typeof storedCustoms[0] === "string") {
      storedCustoms = storedCustoms.map((name, idx) => ({
        id: LAST_API_ID + 1 + idx,
        name: name,
      }));
      localStorage.setItem("custom_locations", JSON.stringify(storedCustoms));
    }

    const apiLocNames = apiData?.locationsByIds?.map((l) => l.name) || [];

    const customLocNames = storedCustoms.map((l) => l.name);

    const merged = [...new Set([...apiLocNames, ...customLocNames])].sort();

    setCombinedLocations(merged);
    setError("");
    setNewLocationName("");
    setSelectedLocation("");
  });

  useEffect(() => {
    if (data && isOpen) {
      syncState(data);
    }
  }, [data, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    setError("");

    let finalLocation = "";

    if (activeTab === "new") {
      const trimmedName = newLocationName.trim();

      if (!trimmedName) {
        setError("Nama lokasi gak boleh kosong!");
        return;
      }

      const isExist = combinedLocations.some(
        (loc) => loc.toLowerCase() === trimmedName.toLowerCase()
      );
      if (isExist) {
        setError("Lokasi ini udah ada di list! Pake tab 'Pilih Lokasi' aja.");
        return;
      }

      const storedCustoms =
        JSON.parse(localStorage.getItem("custom_locations")) || [];

      const maxId = storedCustoms.reduce(
        (max, loc) => (loc.id > max ? loc.id : max),
        LAST_API_ID
      );
      const newId = maxId + 1;

      const newLocationObj = {
        id: newId,
        name: trimmedName,
      };

      const updatedCustoms = [...storedCustoms, newLocationObj];
      localStorage.setItem("custom_locations", JSON.stringify(updatedCustoms));

      finalLocation = trimmedName;
    } else {
      if (!selectedLocation) {
        setError("Pilih dulu lokasinya bos!");
        return;
      }
      finalLocation = selectedLocation;
    }

    const assignments =
      JSON.parse(localStorage.getItem("character_assignments")) || {};

    assignments[charId] = finalLocation;
    localStorage.setItem("character_assignments", JSON.stringify(assignments));

    onUpdate(finalLocation);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-zinc-900 w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 dark:border-zinc-800 scale-100 animate-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="px-6 py-4 border-b border-gray-100 dark:border-zinc-800 flex justify-between items-center bg-gray-50 dark:bg-zinc-900/50">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <MapPin className="text-blue-500" size={20} />
            Pindah Lokasi
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* TABS SWITCHER */}
        <div className="p-4 pb-0">
          <div className="grid grid-cols-2 bg-gray-100 dark:bg-zinc-800 p-1 rounded-lg">
            <button
              onClick={() => {
                setActiveTab("existing");
                setError("");
              }}
              className={`flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === "existing"
                  ? "bg-white dark:bg-zinc-700 text-blue-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700 dark:text-gray-400 "
              }`}
            >
              <List size={16} /> Pilih Lokasi
            </button>
            <button
              onClick={() => {
                setActiveTab("new");
                setError("");
              }}
              className={`flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === "new"
                  ? "bg-white dark:bg-zinc-700 text-blue-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
              }`}
            >
              <PlusCircle size={16} /> Buat Baru
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4 min-h-[160px]">
          <p className="text-sm text-gray-500">
            Assign <strong>{charName}</strong> ke:
          </p>

          {activeTab === "existing" ? (
            <DropDownLocation
              options={combinedLocations}
              value={selectedLocation}
              onChange={setSelectedLocation}
              placeholder="-- Cari / Pilih Lokasi --"
            />
          ) : (
            <div className="animate-in slide-in-from-right-2 duration-200">
              <input
                type="text"
                placeholder="Nama Lokasi Baru..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={newLocationName}
                onChange={(e) => setNewLocationName(e.target.value)}
                autoFocus
              />
              <p className="text-xs text-gray-400 mt-2">
                *Lokasi baru akan otomatis tersimpan ke daftar pilihan.
              </p>
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm font-medium animate-pulse">
              ⚠️ {error}
            </p>
          )}
        </div>

        {/* FOOTER */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-zinc-900/50 flex justify-end gap-3 border-t border-gray-100 dark:border-zinc-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-200 rounded-lg transition"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg shadow-blue-500/20 flex items-center gap-2"
          >
            <Save size={16} />
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}
