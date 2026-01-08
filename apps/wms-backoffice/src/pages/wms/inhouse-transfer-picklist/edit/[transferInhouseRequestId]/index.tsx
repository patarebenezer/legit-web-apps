import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import InhouseTransferPickListUpdateModule from '@modules/wms-inhouse-transfer-picklist/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  transferInhouseRequestId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { transferInhouseRequestId } = props
  return (
    <>
      <InhouseTransferPickListUpdateModule transferInhouseRequestId={transferInhouseRequestId} />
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
