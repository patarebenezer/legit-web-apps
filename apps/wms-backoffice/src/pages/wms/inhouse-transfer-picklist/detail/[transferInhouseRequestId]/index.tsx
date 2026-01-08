import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import InhouseTransferPickListDetailModule from '@modules/wms-inhouse-transfer-picklist/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  transferInhouseRequestId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { transferInhouseRequestId } = props
  return (
    <>
      <InhouseTransferPickListDetailModule transferInhouseRequestId={transferInhouseRequestId} />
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
      transferInhouseRequestId: query.transferInhouseRequestId
    }
  }
}
