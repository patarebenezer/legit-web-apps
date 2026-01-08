import { useQuery, gql } from '@apollo/client'

export const GET_LATEST_ARTICLE_BY_CATEGORY = gql`
  query GetLatestArticleByCategory($categorySlug: ID!) {
    category(id: $categorySlug, idType: SLUG) {
      name
      posts(first: 10, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) {
        nodes {
          id
          slug
          title
          date
          excerpt
          featuredImage {
            node {
              mediaDetails {
                width
                file
                height
              }
            }
          }
          tags {
            nodes {
              name
            }
          }
        }
      }
    }
  }
`

export function useGetLatestArticleByCategory(categorySlug: any) {
  return useQuery(GET_LATEST_ARTICLE_BY_CATEGORY, {
    variables: { categorySlug },
    skip: !categorySlug
  })
}
