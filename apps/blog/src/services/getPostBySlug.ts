import { useQuery, gql } from '@apollo/client'

export const GET_POST_BY_SLUG = gql`
  query GetPostBySlug($articleSlug: ID!) {
    post(id: $articleSlug, idType: SLUG) {
      author {
        node {
          name
        }
      }
      content
      slug
      title
      id
      date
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
      categories {
        nodes {
          name
          slug
        }
      }
    }
  }
`

export function useGetArticle({ articleSlug }: { articleSlug: any }) {
  return useQuery(GET_POST_BY_SLUG, {
    variables: { articleSlug },
    skip: !articleSlug
  })
}
