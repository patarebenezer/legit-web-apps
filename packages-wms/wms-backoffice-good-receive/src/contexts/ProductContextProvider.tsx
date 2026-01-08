/* React Imports */
import React, { createContext, useState } from 'react'

/* Type Imports */
import type { PropsWithChildren } from 'react'
import type { IProductList } from 'src/types'

export type ProductContextTypes = {
  purchaseOrderId: string
  setPurchaseOrderId: React.Dispatch<React.SetStateAction<string>>
  purchaseOrderCode: string
  setPurchaseOrderCode: React.Dispatch<React.SetStateAction<string>>
  purchaseOrderStatus: string
  setPurchaseOrderStatus: React.Dispatch<React.SetStateAction<string>>
  goodsReceiveCode: string
  setGoodsReceiveCode: React.Dispatch<React.SetStateAction<string>>
  selectedProduct: IProductList | null
  setSelectedProduct: React.Dispatch<React.SetStateAction<IProductList | null>>
  gRPOProductId: string
  setGRPOProductId: React.Dispatch<React.SetStateAction<string>>
  goodsReceiveFormPageMode: 'add' | 'edit' | 'return' | null
  setGoodsReceiveFormPageMode: React.Dispatch<React.SetStateAction<'add' | 'edit' | 'return' | null>>
}

export const ProductContext = createContext<ProductContextTypes | null>(null)

const ProductContextProvider: React.FC<PropsWithChildren> = props => {
  const { children } = props

  /* States */
  const [purchaseOrderId, setPurchaseOrderId] = useState('')
  const [purchaseOrderCode, setPurchaseOrderCode] = useState('')
  const [purchaseOrderStatus, setPurchaseOrderStatus] = useState('')
  const [goodsReceiveCode, setGoodsReceiveCode] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<IProductList | null>(null)
  const [gRPOProductId, setGRPOProductId] = useState<string>('')
  const [goodsReceiveFormPageMode, setGoodsReceiveFormPageMode] = useState<'add' | 'edit' | 'return' | null>(null)

  return (
    <ProductContext.Provider
      value={{
        purchaseOrderId,
        setPurchaseOrderId,
        purchaseOrderCode,
        setPurchaseOrderCode,
        goodsReceiveCode,
        setGoodsReceiveCode,
        purchaseOrderStatus,
        setPurchaseOrderStatus,
        selectedProduct,
        setSelectedProduct,
        gRPOProductId,
        setGRPOProductId,
        goodsReceiveFormPageMode,
        setGoodsReceiveFormPageMode
      }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export default ProductContextProvider
