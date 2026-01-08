import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import RecomendationReservationModule from '@modules/reservation/Recomendation/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  reservationId: string
  customerId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <RecomendationReservationModule reservationId={props.reservationId} customerId={props.customerId} />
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
      reservationId: query.reservationId,
      customerId: query.customerId
    }
  }
}
