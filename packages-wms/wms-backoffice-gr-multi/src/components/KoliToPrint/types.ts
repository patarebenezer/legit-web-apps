import { IListProductSubmitted } from 'src/types'

export interface IProps {
  data: IListProductSubmitted | null
  qrCode: string
  bucketCode: string
  goodsReceiveCode: string
  grDate: string
  expiredDate: string
  purchaseOrderCode: string
}
