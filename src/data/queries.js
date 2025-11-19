import { gql } from "@apollo/client";

const GET_CHARACTERS = gql`
  query GetCharacters($page: Int!, $name: String) {
    characters(page: $page, filter: { name: $name }) {
      info {
        next
        count
      }
      results {
        id
        name
        status
        image
        species
        location {
          name
        }
      }
    }
  }
`;

const GET_DETAIL_CHARACTER = gql`
  query GetCharacters($id: ID!) {
    character(id: $id) {
      name
      status
      species
      type
      gender
      origin {
        name
        dimension
      }
      location {
        name
        dimension
      }
      image
      episode {
        name
        air_date
        episode
        characters {
          name
        }
      }
    }
  }
`;

const GET_ALL_LOCATIONS = gql`
  query GetAllLocations($ids: [ID!]!) {
    locationsByIds(ids: $ids) {
      id
      name
    }
  }
`;

const GET_CHARACTERS_BY_IDS = gql`
  query GetCharactersByIds($ids: [ID!]!) {
    charactersByIds(ids: $ids) {
      id
      name
      image
    }
  }
`;

export {
  GET_CHARACTERS,
  GET_DETAIL_CHARACTER,
  GET_ALL_LOCATIONS,
  GET_CHARACTERS_BY_IDS,
};
