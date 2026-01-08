import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsPOReturHead, IListResponsePOReturHead } from 'src/types'

const usePOReturHeadGetList = (props: IListParamsPOReturHead) => {
  const { page, pageSize, id, numberPO, isSend, createdAtFrom, createdAtTo, createdBy } = props

  const data = useQuery<IListResponsePOReturHead>(
    ['POReturHead', page, pageSize, id, numberPO, isSend, createdAtFrom, createdAtTo, createdBy],
    async () => {
      const filter = {
        id: id,
        numberPO: numberPO,
        errorMessage: isSend === 'Waiting' ? 'waiting' : isSend === false ? 'notSend' : undefined,
        isSend: isSend === 'Waiting' ? false : isSend,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      const { data: axiosData } = await services.POReturHeadGetList(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default usePOReturHeadGetList
