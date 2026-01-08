import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsSOReturDetail, IListResponseSOReturDetail } from '../types'

const useSOReturDetailGetList = (props: IListParamsSOReturDetail) => {
  const {
    page,
    pageSize,
    idSalesOrderReturnHeader,
    itemCode,
    idOdooGR,
    nameOdooGR,
    numberGR,
    quantityDone,
    isSend,
    dateGRTo,
    dateGRFrom,
    createdBy,
    createdAtFrom,
    createdAtTo
  } = props

  const data = useQuery<IListResponseSOReturDetail>(
    [
      'SOReturDetail',
      page,
      pageSize,
      idSalesOrderReturnHeader,
      itemCode,
      idOdooGR,
      nameOdooGR,
      numberGR,
      quantityDone,
      isSend,
      dateGRTo,
      dateGRFrom,
      createdBy,
      createdAtFrom,
      createdAtTo
    ],
    async () => {
      const filter = {
        idSalesOrderReturnHeader: idSalesOrderReturnHeader,
        itemCode: itemCode,
        idOdooGR: idOdooGR,
        nameOdooGR: nameOdooGR,
        numberGR: numberGR,
        quantityDone: quantityDone,
        isSend: isSend === 'Waiting' ? false : isSend,
        dateGRTo: dateGRTo,
        dateGRFrom: dateGRFrom,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      if (idSalesOrderReturnHeader) {
        const { data: axiosData } = await services.SOReturDetailGetList(page, pageSize, filter)
        return axiosData
      } else {
        return []
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useSOReturDetailGetList
