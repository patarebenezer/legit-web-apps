export interface IProps {
  ref: any
  purchaseOrderId: string | null
  purchaseOrderCode: string | null
  transactionDate: string | null
  originMasterWarehouseName: string | null
  notes: string | null
  purchaseOrderStatus: string | null
  supplierName: string | null
  goodsReceiveCode: string | null
  printBy: string | null
  printDate: string | null
  version: string | null
  products: Array<{
    masterProductId: number
    productId: number
    productName: string
    productCode: string
    purchaseOrderProductId: string
    unitOfMeasure: string
    qtyPurchaseOrder: number
    qtyReceived: number
    qtyReturn: number
    qtyOutstanding: number
    isHasExpiredDate: boolean
    nonInventoryProductId: string
    productType: string
    qtyPurchaseOrderTolerance: number
    qtyOutstandingTolerance: number
    qtyActual: number
  }>
}
