import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import TransferPicklistDetailModule from '@modules/wms-transfer-picklist/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  transferRequestId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { transferRequestId } = props
  return (
    <>
      <TransferPicklistDetailModule transferRequestId={transferRequestId} />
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
      transferRequestId: query.transferRequestId
    }
  }
}
