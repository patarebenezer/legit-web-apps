import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsPOReturDetail, IListResponsePOReturDetail } from '../types'

const usePOReturDetailGetList = (props: IListParamsPOReturDetail) => {
  const {
    page,
    pageSize,
    idPurchaseOrderReturnHeader,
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

  const data = useQuery<IListResponsePOReturDetail>(
    [
      'POReturDetail',
      page,
      pageSize,
      idPurchaseOrderReturnHeader,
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
        idPurchaseOrderReturnHeader: idPurchaseOrderReturnHeader,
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
      if (idPurchaseOrderReturnHeader) {
        const { data: axiosData } = await services.POReturDetailGetList(page, pageSize, filter)
        return axiosData
      } else {
        return []
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default usePOReturDetailGetList
