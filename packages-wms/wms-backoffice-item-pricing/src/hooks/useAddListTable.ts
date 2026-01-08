import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddTableMasterPrice } from 'src/types'

const useAddListTableMasterPrice = () => {
  const data = useMutation(async (payload: IPropsAddTableMasterPrice) => {
    return await services.addListTableMasterPriceApi(payload)
  })
  return data
}

export default useAddListTableMasterPrice
