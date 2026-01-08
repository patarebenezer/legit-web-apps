import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import OutletsDetailModule from '@modules/outlets/pages/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  outletID: number
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <OutletsDetailModule outletID={props.outletID} />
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
      outletID: query.outletId
    }
  }
}
