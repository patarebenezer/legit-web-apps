import { event } from 'nextjs-google-analytics'

/* 
Recommended event and our own custom event

reference: https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag

custom event naming rules: https://support.google.com/analytics/answer/13316687?hl=en&ref_topic=9756175
*/

type Item = {
  item_id: string
  item_name: string
  price?: number
  quantity?: number
}

type EventNames = 'add_payment_info' | 'add_to_cart' | 'place_order' | 'view_item'

interface EventParams {
  items?: Item[]
  tax?: number
  transaction_id?: string
  label?: string
  category?: string
  payment_type?: string
}

export const logEvent = (name: EventNames, params: EventParams) => {
  event(name, params)
}
