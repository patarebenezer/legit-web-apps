import type { DialogProps } from '@mui/material'
import type { IListPromotionType, IListMenu, IListOutlet } from 'src/types'

export type IAddPromotionModalFormValues = {
  promo_start_date: string | null
  promo_end_date: string | null
  promo_type: IListPromotionType | null
  promo_name: string
  promo_target_menuname: IListMenu[]
  promo_target_outlet_name: IListOutlet[]
  /** @default false */
  editable?: boolean
  /** @default false */
  isActivePromotion?: boolean
  /** @default true */
  isPromoStartDateValid?: boolean
  /** @default true */
  isPromoEndDateValid?: boolean
  /** @default false */
  isSelected?: boolean
}

export interface IProps extends DialogProps {
  selectedForecastPeriod?: string
  formDefaultValues?: IAddPromotionModalFormValues | null
  onFormSubmit: (props: { formValues: IAddPromotionModalFormValues; type: 'Add' | 'Edit' }) => void
}
