import React, { createContext, useState, type PropsWithChildren } from 'react'

import type { TProductList, TApiDetailReturnInResponse } from 'src/types'

export type TReturnInContext = {
  transferReturnId: string
  setTransferReturnId: React.Dispatch<React.SetStateAction<string>>
  returnInDetail: TApiDetailReturnInResponse | null
  setReturnInDetail: React.Dispatch<React.SetStateAction<TApiDetailReturnInResponse | null>>
  selectedProduct: TProductList | null
  setSelectedProduct: React.Dispatch<React.SetStateAction<TProductList | null>>
}

export const ReturnInContext = createContext<TReturnInContext>({
  transferReturnId: '',
  setTransferReturnId: () => true,
  returnInDetail: null,
  setReturnInDetail: () => true,
  selectedProduct: null,
  setSelectedProduct: () => true
})

const ReturnInContextProvider: React.FC<PropsWithChildren> = props => {
  const { children } = props

  /* States */
  const [transferReturnId, setTransferReturnId] = useState('')
  const [returnInDetail, setReturnInDetail] = useState<TApiDetailReturnInResponse | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<TProductList | null>(null)

  return (
    <ReturnInContext.Provider
      value={{
        transferReturnId,
        setTransferReturnId,
        returnInDetail,
        setReturnInDetail,
        selectedProduct,
        setSelectedProduct
      }}
    >
      {children}
    </ReturnInContext.Provider>
  )
}

export default ReturnInContextProvider
