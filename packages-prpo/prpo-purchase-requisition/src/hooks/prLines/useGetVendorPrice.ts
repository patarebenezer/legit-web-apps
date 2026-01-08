import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'

interface IProps {
  vendor_code: string
  item_code: string
  doc_date: string | undefined
  site_code: string
  item_qty: any
  uom: string
}
const useGetVendorPrice = (props: IProps) => {
  const { doc_date, item_code, item_qty, site_code, uom, vendor_code } = props

  const data = useQuery<any>(
    ['getvendor-price', doc_date, item_code, item_qty, site_code, uom, vendor_code],
    async () => {
      const filter = {
        item_code,
        doc_date,
        site_code,
        item_qty,
        uom
      }

      if ((item_code === undefined && uom === undefined) || item_qty === 0) {
        return null
      } else {
        const { data: axiosData } = await services.getVendorPrice(vendor_code, filter)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetVendorPrice
