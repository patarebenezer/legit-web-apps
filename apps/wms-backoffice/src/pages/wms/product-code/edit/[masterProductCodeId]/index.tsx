import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import ProductCodeUpdateModule from '@modules/wms-product-code/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  masterProductCodeId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { masterProductCodeId } = props
  return (
    <>
      <ProductCodeUpdateModule masterProductCodeId={masterProductCodeId} />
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
      masterProductCodeId: query.masterProductCodeId
    }
  }
}
