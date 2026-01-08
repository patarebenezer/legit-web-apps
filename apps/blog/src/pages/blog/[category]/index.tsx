import { GetServerSideProps, GetServerSidePropsContext } from 'next'

import CategoryPage from '@/modules/Category'
import { initializeApollo, addApolloState } from '@/configs/apolloClient'
import {
  GET_CATEGORIES,
  GET_POSTS_BY_CATEGORY,
  GET_LATEST_ARTICLE_BY_CATEGORY,
  GET_CATEGORY_BY_SLUG
} from '@/services/'
import { PAGE_SIZE } from '@/constants'

export default CategoryPage

export const getServerSideProps: GetServerSideProps = async (context: GetServerSidePropsContext) => {
  const client = initializeApollo({})

  await client.query({ query: GET_CATEGORIES })
  await client.query({
    query: GET_POSTS_BY_CATEGORY,
    variables: { categorySlug: context.query.category, size: PAGE_SIZE, offset: 0 }
  })
  await client.query({
    query: GET_LATEST_ARTICLE_BY_CATEGORY,
    variables: { categorySlug: context.query.category }
  })

  await client.query({
    query: GET_CATEGORY_BY_SLUG,
    variables: { categorySlug: context.query.category }
  })

  const documentProps = addApolloState(client, {
    props: {}
  })

  return { props: documentProps.props }
}
