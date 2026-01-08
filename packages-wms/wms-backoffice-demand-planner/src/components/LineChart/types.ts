import type { IPropsGetListActualSales } from 'src/types'

type IPromotion = {
  isVisible?: boolean
  startDate: string
  endDate: string
  name: string
}

export interface IProps {
  /** @default true */
  showLegend?: boolean

  /** @default true */
  showActualLines?: boolean

  /** @default true */
  showAdjustmentLines?: boolean

  /** @default true */
  showForecastLines?: boolean

  /** @default false */
  showPromotions?: boolean

  filter?: IPropsGetListActualSales | null
  promotions?: IPromotion[]
  /** @default 'actual-sales'  */
  dataType?: 'actual-sales' | 'actual-raw-material-sales'
}
