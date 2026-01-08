import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsSOReturHead, IListResponseSOReturHead } from 'src/types'

const useSOReturHeadGetList = (props: IListParamsSOReturHead) => {
  const { page, pageSize, id, numberSO, isSend, createdAtFrom, createdAtTo, createdBy } = props

  const data = useQuery<IListResponseSOReturHead>(
    ['SOReturHead', page, pageSize, id, numberSO, isSend, createdAtFrom, createdAtTo, createdBy],
    async () => {
      const filter = {
        id: id,
        numberSO: numberSO,
        errorMessage: isSend === 'Waiting' ? 'waiting' : isSend === false ? 'notSend' : undefined,
        isSend: isSend === 'Waiting' ? false : isSend,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      const { data: axiosData } = await services.SOReturHeadGetList(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useSOReturHeadGetList
