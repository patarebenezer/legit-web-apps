import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsPayment, IListResponsePayment } from 'src/types'

const useGetPayment = (props: IListParamsPayment) => {
  const {
    page,
    pageSize,
    vendorName,
    idOdooVendorPayment,
    qtyVouchered,
    voucherNo,
    siteCode,
    poNum,
    poLine,
    itemCode,
    itemDesc,
    qty,
    qtyReceived,
    unitPrice,
    subtotalPrice
  } = props

  const data = useQuery<IListResponsePayment>(
    [
      'dataTablePayment',
      page,
      pageSize,
      vendorName,
      idOdooVendorPayment,
      poNum,
      poLine,
      qtyVouchered,
      itemCode,
      itemDesc,
      qty,
      qtyReceived,
      unitPrice,
      subtotalPrice,
      voucherNo,
      siteCode
    ],
    async () => {
      const filter = {
        page: page,
        pageSize: pageSize,
        idOdooVendorPayment: idOdooVendorPayment,
        qtyVouchered: qtyVouchered,
        voucherNo: voucherNo,
        vendorName: vendorName,
        poNum: poNum,
        poLine: poLine,
        itemCode: itemCode,
        siteCode: siteCode,
        itemDesc: itemDesc,
        qty: qty,
        qtyReceived: qtyReceived,
        unitPrice: unitPrice,
        subtotalPrice: subtotalPrice
      }
      const { data: axiosData } = await services.getDataPayment(filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetPayment
