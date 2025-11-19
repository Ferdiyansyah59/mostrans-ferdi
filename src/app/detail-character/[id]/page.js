import { notFound } from "next/navigation";
import { GET_DETAIL_CHARACTER } from "@/data/queries";
import { getClient } from "@/lib/apolloClient";
import DetailCharacterClient from "@/components/DetailCharacterClient";

export default async function DetailCharacterPage({ params }) {
  const { id } = await params;
  let character = null;

  try {
    const { data } = await getClient().query({
      query: GET_DETAIL_CHARACTER,
      variables: { id },
      fetchPolicy: "no-cache",
    });

    character = data?.character;
  } catch (error) {
    console.error("Error fetching character:", error);
  }

  if (!character) {
    return notFound();
  }

  return <DetailCharacterClient character={character} id={id} />;
}
