"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_CHARACTERS } from "@/data/queries";
import CharacterList from "@/components/CharacterList";
import SearchInput from "@/components/micro/SearchInput";
import Header from "@/components/partials/header";

export default function ListCharacterClient({ initialCharacter }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [search, setSearch] = useState("");
  const [assignmentLocation, setAssignmentLocation] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const assignment = JSON.parse(
        localStorage.getItem("character_assignments") || "{}"
      );
      setAssignmentLocation(assignment);
    }

    setSearch(searchTerm);
  }, [searchTerm]);
  const { loading, error, data, fetchMore } = useQuery(GET_CHARACTERS, {
    variables: { page: 1, name: search },
    notifyOnNetworkStatusChange: true,
  });

  const displayData = data?.characters || initialCharacter;
  const hasNextPage = displayData?.info?.next;

  const isNotFound =
    error &&
    (error.message.includes("404") ||
      error.message.toLowerCase().includes("not found"));

  const loadMore = () => {
    if (!hasNextPage || loading) return;

    fetchMore({
      variables: {
        page: hasNextPage,
        name: search,
      },
      updateQuery: (prevResult, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prevResult;
        return {
          characters: {
            __typename: "Characters",
            info: fetchMoreResult.characters.info,
            results: [
              ...prevResult.characters.results,
              ...fetchMoreResult.characters.results,
            ],
          },
        };
      },
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <main className="flex min-h-screen w-full flex-col mx-5 xl:mx-52 my-10 bg-white dark:bg-black">
        <Header title="All Rick and Morty Characters" />

        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Cari nama Karakter..."
        />

        {loading && !displayData ? (
          <p className="text-center mt-10">Loading Characters...</p>
        ) : isNotFound ? (
          <p className="text-center mt-10 text-red-500">
            Karakter dengan nama "{search}" tidak ditemukan
          </p>
        ) : error && !displayData ? (
          <p className="text-center mt-10 text-red-500">
            Gagal mengakses data.
          </p>
        ) : (
          <CharacterList
            data={displayData?.results || []}
            location={assignmentLocation}
          />
        )}

        {hasNextPage && (
          <div className="flex justify-center mt-12 pb-10">
            <button
              onClick={loadMore}
              disabled={loading}
              className="cursor-pointer bg-blue-800 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-lg hover:shadow-blue-500/30 flex items-center gap-2"
            >
              {loading ? <>Loading...</> : "Show more"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
