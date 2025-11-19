"use client";

import CharacterModal from "@/components/characterByLocation/characterModal";
import Header from "@/components/partials/header";
import Nav from "@/components/partials/nav";
import { GET_CHARACTERS_BY_IDS } from "@/data/queries";
import { useQuery } from "@apollo/client/react";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";

function CharacterLocation() {
  const [location, setLocation] = useState([]);
  const [characterLoc, setCharacterLoc] = useState({});
  const [characterLocIds, setCharacterLocIds] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedModalData, setSelectedModalData] = useState({
    name: "",
    characters: [],
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedLocation = JSON.parse(
        localStorage.getItem("custom_locations")
      );
      const storedChar = JSON.parse(
        localStorage.getItem("character_assignments")
      );

      if (storedLocation !== null || storedChar !== null) {
        setLocation(storedLocation);
        setCharacterLoc(storedChar);

        const ids = Object.keys(storedChar);
        setCharacterLocIds(ids);
      }
    }
  }, []);

  const { data, error, loading } = useQuery(GET_CHARACTERS_BY_IDS, {
    variables: { ids: characterLocIds },
    skip: characterLocIds.length === 0,
  });

  if (loading)
    return <div className="p-20 text-center">Loading characters...</div>;
  if (error)
    return (
      <div className="p-20 text-center text-red-500">Error loading data</div>
    );

  const groupedCharacters = {};

  if (data?.charactersByIds) {
    data.charactersByIds.forEach((element) => {
      const customLoc = characterLoc[element.id];
      if (customLoc) {
        if (!groupedCharacters[customLoc]) {
          groupedCharacters[customLoc] = [];
        }
        groupedCharacters[customLoc].push(element);
      }
    });
  }

  const handleOpenCard = (locationName) => {
    const charsInLocation = groupedCharacters[locationName] || [];

    setSelectedModalData({
      name: locationName,
      characters: charsInLocation,
    });

    setIsModalOpen(true);
  };

  console.log(location);
  console.log(characterLoc);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <main className="flex min-h-screen w-full flex-col mx-5 xl:mx-52 my-10 bg-white dark:bg-black">
        <Header title="List Character Location" />

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6 5xl:grid-cols-8 gap-5 mt-10">
          {location.length === 0 && <p>Character by Location is Empty</p>}
          {location.map((item) => (
            <div
              onClick={() => handleOpenCard(item.name)}
              key={item.id}
              className="p-4 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 group cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-2 mb-2 text-gray-400 text-[9px] md:text-xs font-bold uppercase tracking-wider">
                <MapPin size={14} /> Current Location
              </div>
              <p className="text-sm md:text-lg font-semibold text-gray-900 dark:text-white">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </main>
      {isModalOpen && (
        <CharacterModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          locationName={selectedModalData.name}
          characters={selectedModalData.characters}
        />
      )}
    </div>
  );
}

export default CharacterLocation;
