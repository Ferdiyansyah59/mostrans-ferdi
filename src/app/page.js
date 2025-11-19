import ListCharacterClient from "@/components/ListCharacterClient";
import { GET_CHARACTERS } from "@/data/queries";
import { getClient } from "@/lib/apolloClient";

export default async function Home() {
  let character = null;

  try {
    const { data } = await getClient().query({
      query: GET_CHARACTERS,
      variables: { page: 1 },
    });
    character = data?.characters;
  } catch (err) {
    console.error(err);
  }

  return <ListCharacterClient initialCharacter={character} />;
}
