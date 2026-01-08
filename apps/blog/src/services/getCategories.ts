import { useQuery, gql } from '@apollo/client'

export const GET_CATEGORIES = gql`
  query {
    categories(where: { hideEmpty: true, parent: null }) {
      nodes {
        slug
        id
        name
        children {
          edges {
            node {
              id
              slug
              name
            }
          }
        }
      }
    }
  }
`

export function useGetCategories() {
  return useQuery(GET_CATEGORIES)
}
