export interface IProps {
  ref: any
  isPrintable: boolean
  username: string | null
  warehouse: string | null
  jobOrderCode: string | null
  jobOrderQRCode: string | null
  jobOrderDate: string | null
  recipeDetailFormValue: any[]
  packagingDetail: any[]
  item: any
  uom: any
  dedicatedLocation: any
  qtyUomBase?: number | string
  baseUom: string | null
  qtyUomConversion?: number | string
  uomConversion: string | null
  resultQty: string | null
  additionalInfo: string | null
  status: string | null
}
