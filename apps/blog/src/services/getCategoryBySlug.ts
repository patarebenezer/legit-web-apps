import { gql, useQuery } from '@apollo/client'

export const GET_CATEGORY_BY_SLUG = gql`
  query GetCategoryBySlug($categorySlug: ID!) {
    category(idType: SLUG, id: $categorySlug) {
      name
      description
    }
  }
`

export function useGetCategoryBySlug(categorySlug: any) {
  return useQuery(GET_CATEGORY_BY_SLUG, { variables: { categorySlug }, skip: !categorySlug })
}
