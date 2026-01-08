import { useContext } from 'react'
import { TransferInContext, type TTransferInContext } from 'src/contexts/TransferInContextProvider'

const useTransferInContext = () => {
  return useContext(TransferInContext) as TTransferInContext
}

export default useTransferInContext
