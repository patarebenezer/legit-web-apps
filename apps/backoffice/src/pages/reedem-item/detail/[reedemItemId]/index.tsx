import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetailReedemItemModule from '@modules/reedem-item/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  reedemItemId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetailReedemItemModule reedemItemId={props.reedemItemId} />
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
      reedemItemId: query.reedemItemId
    }
  }
}
