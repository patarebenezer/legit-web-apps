import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import TransferOutUpdateModule from '@modules/wms-transfer-out/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  transferOutId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { transferOutId } = props
  return (
    <>
      <TransferOutUpdateModule transferOutId={transferOutId} />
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
      transferOutId: query.transferOutId
    }
  }
}
