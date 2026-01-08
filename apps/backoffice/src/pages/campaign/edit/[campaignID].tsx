import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import EditCampaignModule from '@modules/campaign/Edit'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  campaignID: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <EditCampaignModule campaignID={props.campaignID} />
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
      campaignID: query.campaignID
    }
  }
}
