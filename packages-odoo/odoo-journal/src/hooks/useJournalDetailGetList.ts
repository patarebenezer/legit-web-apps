import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsDetailJournal, IListResponseJournalDetail } from '../types'

const useJournalDetailGetList = (props: IListParamsDetailJournal) => {
  const {
    page,
    pageSize,
    idJournalHeader,
    amount,
    region,
    brand,
    outlet,
    isStockOpnamePlus,
    productCode,
    itemCode,
    createdAtFrom,
    createdAtTo,
    createdBy
  } = props

  const data = useQuery<IListResponseJournalDetail>(
    [
      'jurnalDetail',
      page,
      pageSize,
      idJournalHeader,
      amount,
      region,
      brand,
      outlet,
      isStockOpnamePlus,
      productCode,
      itemCode,
      createdAtFrom,
      createdAtTo,
      createdBy
    ],
    async () => {
      const filter = {
        idJournalHeader: idJournalHeader,
        amount: amount,
        region: region,
        brand: brand,
        outlet: outlet,
        productCode: productCode,
        itemCode: itemCode,
        isStockOpnamePlus: isStockOpnamePlus,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      if (idJournalHeader) {
        const { data: axiosData } = await services.journalDetailGetList(page, pageSize, filter)
        return axiosData
      } else {
        return []
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useJournalDetailGetList
