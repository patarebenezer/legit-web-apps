import { GetServerSideProps, GetServerSidePropsContext } from 'next'

import { LandingBlog } from '@/modules'
import { initializeApollo, addApolloState } from '@/configs/apolloClient'
import { GET_CATEGORIES } from '@/services/'

export default LandingBlog

export const getServerSideProps: GetServerSideProps = async (_: GetServerSidePropsContext) => {
  const client = initializeApollo({})

  await client.query({ query: GET_CATEGORIES })

  const documentProps = addApolloState(client, {
    props: {}
  })

  return { props: documentProps.props }
}
