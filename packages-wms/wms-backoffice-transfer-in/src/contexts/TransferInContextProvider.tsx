/* React Imports */
import React, { createContext, useState, type PropsWithChildren } from 'react'

/* Type Imports */
import type { IProductList, TApiDetailTransferInResponse } from 'src/types'

export type TTransferInContext = {
  transferOutId: string
  setTransferOutId: React.Dispatch<React.SetStateAction<string>>
  transferInDetail: TApiDetailTransferInResponse | null
  setTransferInDetail: React.Dispatch<React.SetStateAction<TApiDetailTransferInResponse | null>>
  selectedProduct: IProductList | null
  setSelectedProduct: React.Dispatch<React.SetStateAction<IProductList | null>>
}

export const TransferInContext = createContext<TTransferInContext>({
  transferOutId: '',
  setTransferOutId: () => true,
  transferInDetail: null,
  setTransferInDetail: () => true,
  selectedProduct: null,
  setSelectedProduct: () => true
})

const TransferInContextProvider: React.FC<PropsWithChildren> = props => {
  const { children } = props

  /* States */
  const [transferOutId, setTransferOutId] = useState('')
  const [transferInDetail, setTransferInDetail] = useState<TApiDetailTransferInResponse | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<IProductList | null>(null)

  return (
    <TransferInContext.Provider
      value={{
        transferOutId,
        setTransferOutId,
        transferInDetail,
        setTransferInDetail,
        selectedProduct,
        setSelectedProduct
      }}
    >
      {children}
    </TransferInContext.Provider>
  )
}

export default TransferInContextProvider
