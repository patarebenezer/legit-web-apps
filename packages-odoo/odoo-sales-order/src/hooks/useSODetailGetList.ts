import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsSODetail, IListResponseSODetail } from '../types'

const useSODetailGetList = (props: IListParamsSODetail) => {
  const {
    page,
    pageSize,
    idSalesOrderHeader,
    idOdooDetail,
    name,
    onHandQty,
    itemCode,
    qtyDelivered,
    productUomQty,
    productUom,
    priceAvg,
    priceUnit,
    region,
    brand,
    isSend,
    quantityDone,
    outlet,
    numberDelivery,
    lineNum,
    tax,
    createdBy,
    createdAtFrom,
    createdAtTo
  } = props

  const data = useQuery<IListResponseSODetail>(
    [
      'SODetail',
      page,
      pageSize,
      idSalesOrderHeader,
      idOdooDetail,
      name,
      itemCode,
      onHandQty,
      qtyDelivered,
      productUomQty,
      productUom,
      priceAvg,
      priceUnit,
      region,
      brand,
      quantityDone,
      outlet,
      numberDelivery,
      lineNum,
      tax,
      isSend,
      createdBy,
      createdAtFrom,
      createdAtTo
    ],
    async () => {
      const filter = {
        idSalesOrderHeader: idSalesOrderHeader,
        idOdooDetail: idOdooDetail,
        name: name,
        itemCode: itemCode,
        onHandQty: onHandQty,
        qtyDelivered: qtyDelivered,
        productUom: productUom,
        productUomQty: productUomQty,
        region: region,
        priceAvg: priceAvg,
        priceUnit: priceUnit,
        brand: brand,
        outlet: outlet,
        numberDelivery: numberDelivery,
        lineNume: lineNum,
        tax: tax,
        quantityDone: quantityDone,
        isSend: isSend === 'Waiting' ? false : isSend,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      if (idSalesOrderHeader) {
        const { data: axiosData } = await services.SODetailGetList(page, pageSize, filter)
        return axiosData
      } else {
        return []
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useSODetailGetList
