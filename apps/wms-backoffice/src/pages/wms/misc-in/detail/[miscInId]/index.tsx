import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import MiscInDetailModule from '@modules/wms-misc-in/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

interface IProps {
  miscInId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { miscInId } = props

  return (
    <>
      <MiscInDetailModule miscInId={miscInId} />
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
      miscInId: query.miscInId
    }
  }
}
