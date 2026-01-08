import type { IApiResponseDetailFc } from 'src/types'

export type IParsedResponse = {
  data: Omit<IApiResponseDetailFc['data'], 'promotionJson'> & {
    promotionJson: {
      forecast_period: string
      forecast_date: string
      promotion_json: {
        data: Array<{
          promo_start_date: string
          promo_end_date: string
          promo_type: string
          promo_name: string
          promo_target_menuname: string
          promo_target_outlet_name: string
        }>
      }
    }
  }
}

export type IFormattedResponse = {
  data: Omit<IApiResponseDetailFc['data'], 'promotionJson'> & {
    promotionJson: {
      forecast_period: string
      forecast_date: string
      promotion_json: {
        data: Array<{
          promo_start_date: string
          promo_end_date: string
          promo_type: string
          promo_name: string
          promo_target_menuname: string[]
          promo_target_outlet_name: string[]
        }>
      }
    }
  }
}
