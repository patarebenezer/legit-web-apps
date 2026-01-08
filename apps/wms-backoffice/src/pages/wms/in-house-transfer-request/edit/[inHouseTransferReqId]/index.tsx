import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import InhouseTransferReqEdit from '@modules/wms-in-house-transfer-request/Edit'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  inHouseTransferReqId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { inHouseTransferReqId } = props
  return (
    <>
      <InhouseTransferReqEdit inHouseTransferReqId={inHouseTransferReqId} />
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
