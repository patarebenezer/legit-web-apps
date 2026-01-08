import { GetServerSideProps, GetServerSidePropsContext } from 'next'

import ArticlePage from '@/modules/Article'
import { initializeApollo, addApolloState } from '@/configs/apolloClient'
import { GET_CATEGORIES, GET_POST_BY_SLUG } from '@/services/'

export default ArticlePage

export const getServerSideProps: GetServerSideProps = async (context: GetServerSidePropsContext) => {
  const client = initializeApollo({})

  await client.query({ query: GET_CATEGORIES })
  await client.query({ query: GET_POST_BY_SLUG, variables: { articleSlug: context.query.article } })

  const documentProps = addApolloState(client, {
    props: {}
  })

  return { props: documentProps.props }
}
