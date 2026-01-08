import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import InhouseTransferReqDetail from '@modules/wms-in-house-transfer-request/Detail'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  inHouseTransferReqId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { inHouseTransferReqId } = props
  return (
    <>
      <InhouseTransferReqDetail inHouseTransferReqId={inHouseTransferReqId} />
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
      inHouseTransferReqId: query.inHouseTransferReqId
    }
  }
}
