import { GetServerSideProps, GetServerSidePropsContext } from 'next'

import { Zendesk } from '@/modules'

export default Zendesk

export const getServerSideProps: GetServerSideProps = async (_: GetServerSidePropsContext) => {
  return { props: {} }
}
