import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsHrPcDetailJournal, IListResponseHrPcDetail } from 'src/types'

const useJournalTrxDetailGetList = (props: IListParamsHrPcDetailJournal) => {
  const {
    page,
    pageSize,
    idJournalHeader,
    region,
    brand,
    outlet,
    accountCodeDebit,
    accountCodeCredit,
    amountDebit,
    amountCredit,
    createdAtFrom,
    createdAtTo,
    createdBy
  } = props

  const data = useQuery<IListResponseHrPcDetail>(
    [
      'jurnalTrxDetail',
      page,
      pageSize,
      idJournalHeader,
      region,
      brand,
      outlet,
      accountCodeDebit,
      accountCodeCredit,
      amountDebit,
      amountCredit,
      createdAtFrom,
      createdAtTo,
      createdBy
    ],
    async () => {
      const filter = {
        idJournalHeader: idJournalHeader,
        region: region,
        brand: brand,
        outlet: outlet,
        accountCodeDebit: accountCodeDebit,
        accountCodeCredit: accountCodeCredit,
        amountDebit: amountDebit,
        amountCredit: amountCredit,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      if (idJournalHeader) {
        const { data: axiosData } = await services.journalTrxDetailGetList(page, pageSize, filter)
        return axiosData
      } else {
        return []
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useJournalTrxDetailGetList
