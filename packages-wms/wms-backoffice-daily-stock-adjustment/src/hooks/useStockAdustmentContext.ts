import { useContext } from 'react'
import { StockContext, StockContextType } from 'src/context/StockAdjustment'

const useStockAdjustmentContext = () => {
  return useContext(StockContext) as StockContextType
}

export default useStockAdjustmentContext
