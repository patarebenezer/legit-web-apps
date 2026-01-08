import { gql } from '@apollo/client'

export const GET_ALL_POSTS_SLUG = gql`
  query {
    posts(where: { status: PUBLISH }) {
      nodes {
        slug
        categories {
          nodes {
            slug
          }
        }
      }
    }
  }
`
