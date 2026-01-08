import { PaymentGopay, PaymentCreditCard, PaymentOvo, PaymentLinkAja } from '@configs/Svgs'

const CC = 'creditcard'
const CC_88 = 'cc88'
const OVO = 'ovo'
const OVO_88 = 'ovo88'
const GOPAY = 'gopay'
const LINKAJA = 'linkaja'

export const MAP_PAYMENTS_ICON: { [key: string]: any } = {
  [CC]: PaymentCreditCard,
  [CC_88]: PaymentCreditCard,
  [OVO]: PaymentOvo,
  [GOPAY]: PaymentGopay,
  [LINKAJA]: PaymentLinkAja,
  [OVO_88]: PaymentOvo
}
