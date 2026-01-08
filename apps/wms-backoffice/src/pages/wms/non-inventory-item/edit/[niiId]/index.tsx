import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import NonInventoryItemEditModule from '@modules/wms-non-inventory-item/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  niiId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { niiId } = props
  return (
    <>
      <NonInventoryItemEditModule niiId={niiId} />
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
      niiId: query.niiId
    }
  }
}
