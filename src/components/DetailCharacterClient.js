"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeftFromLine } from "lucide-react";

import ImageComponent from "@/components/micro/ImageComponent";
import CharacterInformation from "@/components/detailCharacter/characterInformation";
import LocationInfo from "@/components/detailCharacter/locationInfo";
import Episode from "@/components/detailCharacter/epsiode";
import AssignButton from "@/components/detailCharacter/asignButton";
import LocationAsignModal from "@/components/detailCharacter/LocationAsignModal";

export default function DetailCharacterClient({ character, id }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customLocation, setCustomLocation] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const assignments = JSON.parse(
        localStorage.getItem("character_assignments") || "{}"
      );
      if (assignments[id]) {
        setCustomLocation(assignments[id]);
      }
    }
  }, [id]);

  const displayLocation = customLocation || character.location?.name;
  const isCustom = !!customLocation;

  return (
    <section className="p-5 md:p-20">
      <div className="bg-gray-100 dark:bg-zinc-900 grid xl:grid-cols-2 gap-5">
        <ImageComponent
          src={character.image}
          alt={character.name}
          priority={true}
        />

        <div className="p-6 space-y-8">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 w-fit bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 hover:border-blue-500 dark:hover:border-blue-500 text-sm font-medium rounded-lg shadow-sm transition-all group"
          >
            <ArrowLeftFromLine
              size={16}
              className="text-gray-500 group-hover:text-blue-500 transition-colors"
            />
            <span className="hidden sm:inline">Back to Character List</span>
          </Link>

          <div className="relative">
            <AssignButton onClick={() => setIsModalOpen(true)} />
            <CharacterInformation data={character} />
          </div>
          <LocationInfo
            data={character}
            location={displayLocation}
            isCustom={isCustom}
          />
          <Episode data={character} />
        </div>
      </div>
      {isModalOpen && (
        <LocationAsignModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          charName={character.name}
          charId={id}
          onUpdate={(newLoc) => setCustomLocation(newLoc)}
        />
      )}
    </section>
  );
}
