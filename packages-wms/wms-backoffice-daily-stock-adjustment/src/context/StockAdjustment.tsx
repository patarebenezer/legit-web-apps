import React, { createContext, useState } from 'react'
import { ITypeInventoriesDetail } from 'src/types'

interface IProps {
  children: React.ReactNode
}

export interface StockContextType {
  masterWarehouseId: number | null
  setMasterWarehouseId: React.Dispatch<React.SetStateAction<number | null>>
  persona: string
  setPersona: React.Dispatch<React.SetStateAction<string>>
  isEnabled: boolean
  setEnabled: React.Dispatch<React.SetStateAction<boolean>>
  selectedProduct: ITypeInventoriesDetail | null
  setSelectedProduct: React.Dispatch<React.SetStateAction<ITypeInventoriesDetail | null>>
  clearSelectedProduct: () => void
  isAddItem: boolean
  setIsAddItem: React.Dispatch<React.SetStateAction<boolean>>
  toggleIsAddItem: () => void
  isOpenModalConfirmation: boolean
  setIsOpenModalConfirmation: React.Dispatch<React.SetStateAction<boolean>>
  inventorySame: ITypeInventoriesDetail | null
  setInventorySame: React.Dispatch<React.SetStateAction<ITypeInventoriesDetail | null>>
  adjustmentId: string
  setAdjustmentId: React.Dispatch<React.SetStateAction<string>>
}

export const StockContext = createContext<StockContextType>({
  masterWarehouseId: null,
  setMasterWarehouseId: () => false,
  persona: '',
  setPersona: () => false,
  isEnabled: false,
  setEnabled: () => false,
  selectedProduct: null,
  setSelectedProduct: () => true,
  clearSelectedProduct: () => true,
  isAddItem: false,
  setIsAddItem: () => false,
  toggleIsAddItem: () => true,
  isOpenModalConfirmation: false,
  setIsOpenModalConfirmation: () => false,
  inventorySame: null,
  setInventorySame: () => false,
  adjustmentId: '',
  setAdjustmentId: () => ''
})

const StockAdjustmentContextProvider: React.FC<IProps> = props => {
  const { children } = props

  /* States */
  const [masterWarehouseId, setMasterWarehouseId] = useState<number | null>(null)
  const [persona, setPersona] = useState('')
  const [isEnabled, setEnabled] = useState<boolean>(false)
  const [isAddItem, setIsAddItem] = useState<boolean>(false)
  const [selectedProduct, setSelectedProduct] = useState<ITypeInventoriesDetail | null>(null)
  const [isOpenModalConfirmation, setIsOpenModalConfirmation] = useState<boolean>(false)
  const [inventorySame, setInventorySame] = useState<ITypeInventoriesDetail | null>(null)
  const [adjustmentId, setAdjustmentId] = useState<string>('')

  /* Functions */
  const clearSelectedProduct = () => setSelectedProduct(null)
  const toggleIsAddItem = () => setIsAddItem(prev => !prev)

  return (
    <StockContext.Provider
      value={{
        masterWarehouseId,
        setMasterWarehouseId,
        persona,
        setPersona,
        isEnabled,
        setEnabled,
        selectedProduct,
        setSelectedProduct,
        clearSelectedProduct,
        isAddItem,
        setIsAddItem,
        toggleIsAddItem,
        isOpenModalConfirmation,
        setIsOpenModalConfirmation,
        inventorySame,
        setInventorySame,
        adjustmentId,
        setAdjustmentId
      }}
    >
      {children}
    </StockContext.Provider>
  )
}

export default StockAdjustmentContextProvider
