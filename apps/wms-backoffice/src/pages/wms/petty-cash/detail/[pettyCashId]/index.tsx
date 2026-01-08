import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import PettyCashDetail from '@modules/wms-petty-cash/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  pettyCashId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { pettyCashId } = props
  return (
    <>
      <PettyCashDetail pettyCashId={pettyCashId} />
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
      pettyCashId: query.pettyCashId
    }
  }
}
