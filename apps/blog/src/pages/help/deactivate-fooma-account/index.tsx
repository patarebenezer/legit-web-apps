import { GetServerSideProps, GetServerSidePropsContext } from 'next'

import { DeactiveFooma } from '@/modules'

export default DeactiveFooma

export const getServerSideProps: GetServerSideProps = async (_: GetServerSidePropsContext) => {
  return { props: {} }
}
