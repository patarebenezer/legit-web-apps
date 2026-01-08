import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsAutoSalesPosDetailJournal, IListResponseAutoSalesPosDetail } from 'src/types'

const useJournalAutoSalesPosDetailGetList = (props: IListParamsAutoSalesPosDetailJournal) => {
  const {
    page,
    pageSize,
    idJournalHeader,
    account,
    name,
    region,
    brand,
    outlet,
    tax,
    itemCode,
    uom,
    quantity,
    priceUnit,
    createdAtFrom,
    createdAtTo,
    createdBy
  } = props

  const data = useQuery<IListResponseAutoSalesPosDetail>(
    [
      'journalAutoSalesPosDetail',
      idJournalHeader,
      page,
      pageSize,
      account,
      name,
      region,
      brand,
      outlet,
      tax,
      itemCode,
      uom,
      quantity,
      priceUnit,
      createdAtFrom,
      createdAtTo,
      createdBy
    ],
    async () => {
      const filter = {
        idJournalHeader: idJournalHeader,
        account: account,
        name: name,
        region: region,
        brand: brand,
        outlet: outlet,
        tax: tax,
        itemCode: itemCode,
        uom: uom,
        quantity: quantity,
        priceUnit: priceUnit,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      if (idJournalHeader) {
        const { data: axiosData } = await services.journalAutoSalesPosDetailGetList(page, pageSize, filter)
        return axiosData
      } else {
        return []
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useJournalAutoSalesPosDetailGetList
