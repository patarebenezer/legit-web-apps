import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import PartnershipDetailModule from '@modules/partnership/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  partnershipId: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <PartnershipDetailModule partnershipId={props.partnershipId} status={props.status} />
    </>
  )
}

export default MainComponent

export const getServerSideProps: GetServerSideProps = async context => {
  const { locale, query } = context

  if (!locale) {
    throw new Error('locale not found')
  }
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
      partnershipId: query.partnershipId,
      status: query.status
    }
  }
}
