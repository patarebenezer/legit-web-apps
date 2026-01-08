import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import ProcessTransferInvestigateModule from '@modules/wms-transfer-investigate/Process/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  transferInvestigateId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { transferInvestigateId } = props

  return (
    <>
      <ProcessTransferInvestigateModule transferInvestigateId={transferInvestigateId} />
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
      transferInvestigateId: query.transferInvestigateId
    }
  }
}
