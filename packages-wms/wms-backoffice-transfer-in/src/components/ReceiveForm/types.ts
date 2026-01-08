import type { IPropsRegisterTransferInFormInputWithAdjustableExpiredDate } from 'src/types'

export type TSubFormValues = IPropsRegisterTransferInFormInputWithAdjustableExpiredDate['receiving'][number]

export interface IProps {
  /** @default false */
  isSubmitted?: boolean
  parentIndex: number
  /** @default false */
  showClearButton?: boolean
  onClearButtonClick?: (index: number) => void
}
