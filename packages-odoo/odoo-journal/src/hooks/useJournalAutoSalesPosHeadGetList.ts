import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsHeaderJournal, IListResponseJournalHead } from 'src/types'

const useJournalAutoSalesPosHeadGetList = (props: IListParamsHeaderJournal) => {
  const {
    page,
    pageSize,
    id,
    idOdoo,
    source,
    nameTrx,
    dateTrxFrom,
    dateTrxTo,
    number,
    vendor,
    sitesCode,
    journalName,
    isSend,
    createdAtFrom,
    createdAtTo,
    createdBy
  } = props

  const data = useQuery<IListResponseJournalHead>(
    [
      'journalAutoSalesPosHead',
      id,
      idOdoo,
      page,
      pageSize,
      source,
      nameTrx,
      dateTrxFrom,
      dateTrxTo,
      number,
      vendor,
      sitesCode,
      journalName,
      isSend,
      createdAtFrom,
      createdAtTo,
      createdBy
    ],
    async () => {
      const filter = {
        id: id,
        idOdoo: idOdoo,
        source: source,
        nameTrx: nameTrx,
        dateTrxFrom: dateTrxFrom,
        dateTrxTo: dateTrxTo,
        number: number,
        vendor: vendor,
        sitesCode: sitesCode,
        journalName: journalName,
        errorMessage: isSend === 'Waiting' ? 'waiting' : isSend === false ? 'notSend' : undefined,
        isSend: isSend === 'Waiting' ? false : isSend,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      const { data: axiosData } = await services.journalAutoSalesPosHeaderGetList(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useJournalAutoSalesPosHeadGetList
