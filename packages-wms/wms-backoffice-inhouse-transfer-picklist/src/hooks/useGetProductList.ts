import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiProductResponse } from 'src/types'

type IProps = {
  transferInhouseRequestId: string
  pickListId: string | null
}

const useGetProductList = (props: IProps) => {
  const { transferInhouseRequestId, pickListId } = props

  const data = useQuery<IApiProductResponse>(
    ['inhouse-transfer-picklist-product-list', transferInhouseRequestId, pickListId],
    async () => {
      const { data: axiosData } = await services.inHouseTransferPicklistOnRequestGetProductList(
        transferInhouseRequestId,
        pickListId
      )
      return axiosData
    },
    {
      keepPreviousData: true
    }
  )

  return data
}

export default useGetProductList
