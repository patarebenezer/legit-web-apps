import { EditCampaignPage } from '@backoffice/campaign'

type IProps = {
  campaignID: string
}

export default function MainPage(props: IProps) {
  return (
    <>
      <EditCampaignPage {...props} />
    </>
  )
}
