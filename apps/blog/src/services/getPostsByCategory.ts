import { useQuery, gql } from '@apollo/client'

export const GET_POSTS_BY_CATEGORY = gql`
  query GetPostsByCategory($categorySlug: String!, $size: Int, $offset: Int) {
    posts(
      where: {
        categoryName: $categorySlug
        status: PUBLISH
        orderby: { field: TITLE, order: ASC }
        offsetPagination: { size: $size, offset: $offset }
      }
    ) {
      pageInfo {
        offsetPagination {
          hasMore
          hasPrevious
          total
        }
      }
      nodes {
        id
        isSticky
        title
        content
        date
        slug
        featuredImage {
          node {
            mediaDetails {
              width
              file
              height
            }
          }
        }
        categories {
          nodes {
            name
          }
        }
      }
    }
  }
`

export function useGetPostsByCategory({
  categorySlug,
  offset,
  size
}: {
  categorySlug: string
  offset: number
  size: number
}) {
  return useQuery(GET_POSTS_BY_CATEGORY, {
    variables: { categorySlug, offset, size },
    skip: !categorySlug
  })
}
