import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsPOHead, IListResponsePOHead } from '../types'

const usePOHeadGetList = (props: IListParamsPOHead) => {
  const {
    page,
    pageSize,
    id,
    idOdoo,
    source,
    numberPO,
    dateOrderFrom,
    dateOrderTo,
    vendor,
    sitesCode,
    paymentTerm,
    dateApprovedFrom,
    dateApprovedTo,
    errorMessage,
    isSend,
    shipTo,
    createdBy,
    createdAtFrom,
    createdAtTo
  } = props

  const data = useQuery<IListResponsePOHead>(
    [
      'POHeader',
      page,
      pageSize,
      id,
      idOdoo,
      source,
      vendor,
      numberPO,
      dateOrderFrom,
      dateOrderTo,
      sitesCode,
      paymentTerm,
      dateApprovedFrom,
      dateApprovedTo,
      errorMessage,
      isSend,
      shipTo,
      createdBy,
      createdAtFrom,
      createdAtTo
    ],
    async () => {
      const filter = {
        id: id,
        idOdoo: idOdoo,
        source: source,
        numberPO: numberPO,
        vendor: vendor,
        dateOrderFrom: dateOrderFrom,
        dateOrderTo: dateOrderTo,
        sitesCode: sitesCode,
        paymentTerm: paymentTerm,
        dateApprovedFrom: dateApprovedFrom,
        dateApprovedTo: dateApprovedTo,
        errorMessage: isSend === 'Waiting' ? 'waiting' : isSend === false ? 'notSend' : undefined,
        isSend: isSend === 'Waiting' ? false : isSend,
        shipTo: shipTo,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      const { data: axiosData } = await services.POHeadGetList(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default usePOHeadGetList
