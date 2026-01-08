/* React Imports */
import React from 'react'

/* Third Party Imports */
import { EditPageWrapper } from 'src/components'
import ProductContextProvider from 'src/contexts/ProductContextProvider'

interface IProps {
  purchaseOrderId: string
}

const MainPage: React.FC<IProps> = props => {
  const { purchaseOrderId } = props

  return (
    <ProductContextProvider>
      <EditPageWrapper purchaseOrderId={purchaseOrderId} />
    </ProductContextProvider>
  )
}

export default MainPage
