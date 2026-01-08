import { useQuery, gql } from '@apollo/client'

export const GET_LATEST_ARTICLE = gql`
  query GetLatestArticles($currentPostId: ID) {
    posts(first: 10, where: { status: PUBLISH, orderby: { field: DATE, order: DESC }, notIn: [$currentPostId] }) {
      nodes {
        id
        slug
        title
        date
        excerpt
        tags {
          nodes {
            name
          }
        }
        categories {
          nodes {
            slug
          }
        }
        featuredImage {
          node {
            mediaDetails {
              width
              file
              height
            }
          }
        }
      }
    }
  }
`

export function useGetLatestArticle(currentPostId?: any) {
  return useQuery(GET_LATEST_ARTICLE, { variables: { currentPostId }, skip: currentPostId ? !currentPostId : false })
}
