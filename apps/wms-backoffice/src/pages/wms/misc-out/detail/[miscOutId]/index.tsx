import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import MiscOutDetailModule from '@modules/wms-misc-out/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

interface IProps {
  miscOutId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { miscOutId } = props

  return (
    <>
      <MiscOutDetailModule miscOutId={miscOutId} />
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
      miscOutId: query.miscOutId
    }
  }
}
