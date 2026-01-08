import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import EditReturnInModule from '@modules/wms-return-in/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  transferReturnId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { transferReturnId } = props
  return (
    <>
      <EditReturnInModule transferReturnId={transferReturnId} />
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
      transferReturnId: query.transferReturnId
    }
  }
}
