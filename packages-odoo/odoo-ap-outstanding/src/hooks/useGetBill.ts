import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsBill, IListResponseBill } from 'src/types'

const useGetBill = (props: IListParamsBill) => {
  const {
    page,
    pageSize,
    vendorName,
    siteCode,
    idOdooVendorBill,
    invoiceNo,
    poNum,
    poLine,
    itemCode,
    itemDesc,
    qty,
    qtyReceived,
    unitPrice,
    subtotalPrice
  } = props

  const data = useQuery<IListResponseBill>(
    [
      'dataTableBill',
      page,
      pageSize,
      vendorName,
      poNum,
      poLine,
      itemCode,
      itemDesc,
      invoiceNo,
      idOdooVendorBill,
      siteCode,
      qty,
      qtyReceived,
      unitPrice,
      subtotalPrice
    ],
    async () => {
      const filter = {
        page: page,
        pageSize: pageSize,
        siteCode: siteCode,
        vendorName: vendorName,
        idOdooVendorBill: idOdooVendorBill,
        invoiceNo: invoiceNo,
        poNum: poNum,
        poLine: poLine,
        itemCode: itemCode,
        itemDesc: itemDesc,
        qty: qty,
        qtyReceived: qtyReceived,
        unitPrice: unitPrice,
        subtotalPrice: subtotalPrice
      }
      const { data: axiosData } = await services.getDataBill(filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetBill
