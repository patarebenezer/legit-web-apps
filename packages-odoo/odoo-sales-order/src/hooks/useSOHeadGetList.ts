import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsSOHeader, IListResponseSOHead } from '../types'

const useSOHeaderGetList = (props: IListParamsSOHeader) => {
  const {
    page,
    pageSize,
    id,
    idOdoo,
    numberSO,
    shipFrom,
    createDateFrom,
    createDateTo,
    paymentTerm,
    dateOrderFrom,
    dateOrderTo,
    vendor,
    sitesCode,
    isSend,
    createdAtFrom,
    createdAtTo,
    createdBy
  } = props

  const data = useQuery<IListResponseSOHead>(
    [
      'SOHeader',
      page,
      pageSize,
      id,
      idOdoo,
      numberSO,
      shipFrom,
      createDateFrom,
      createDateTo,
      paymentTerm,
      dateOrderFrom,
      dateOrderTo,
      vendor,
      sitesCode,
      isSend,
      createdAtFrom,
      createdAtTo,
      createdBy
    ],
    async () => {
      const filter = {
        id: id,
        idOdoo: idOdoo,
        numberSO: numberSO,
        shipFrom: shipFrom,
        createDateFrom: createDateFrom,
        createDateTo: createDateTo,
        vendor: vendor,
        paymentTerm: paymentTerm,
        dateOrderFrom: dateOrderFrom,
        dateOrderTo: dateOrderTo,
        sitesCode: sitesCode,
        errorMessage: isSend === 'Waiting' ? 'waiting' : isSend === false ? 'notSend' : undefined,
        isSend: isSend === 'Waiting' ? false : isSend,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      const { data: axiosData } = await services.SOHeaderGetList(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useSOHeaderGetList
