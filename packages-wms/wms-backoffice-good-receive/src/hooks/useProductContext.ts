import { useContext } from 'react'
import { ProductContext, ProductContextTypes } from 'src/contexts/ProductContextProvider'

const useProductContext = () => {
  return useContext(ProductContext) as ProductContextTypes
}

export default useProductContext
