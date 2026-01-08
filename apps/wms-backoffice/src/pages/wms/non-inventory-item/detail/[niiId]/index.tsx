import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import NonInventoryItemDetailModule from '@modules/wms-non-inventory-item/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  niiId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { niiId } = props
  return (
    <>
      <NonInventoryItemDetailModule niiId={niiId} />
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
