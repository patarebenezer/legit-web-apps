import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import SitesDetailModule from '@modules/wms-sites/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  sitesId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { sitesId } = props
  return (
    <>
      <SitesDetailModule sitesId={sitesId} />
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
      sitesId: query.sitesId
    }
  }
}
