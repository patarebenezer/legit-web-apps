import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsPODetail, IListResponsePODetail } from '../types'

const usePODetailGetList = (props: IListParamsPODetail) => {
  const {
    page,
    pageSize,
    idPurchaseOrderHeader,
    idOdooDetail,
    description,
    productQty,
    priceUnit,
    datePlannedFrom,
    datePlannedTo,
    itemCode,
    productUom,
    productUomQty,
    quantityDone,
    taxesName,
    region,
    isSend,
    brand,
    outlet,
    numberGR,
    lineNum,
    createdAtFrom,
    createdAtTo,
    createdBy
  } = props

  const data = useQuery<IListResponsePODetail>(
    [
      'PODetail',
      page,
      pageSize,
      idPurchaseOrderHeader,
      idOdooDetail,
      description,
      itemCode,
      productQty,
      priceUnit,
      datePlannedFrom,
      datePlannedTo,
      productUom,
      productUomQty,
      quantityDone,
      taxesName,
      region,
      brand,
      outlet,
      numberGR,
      lineNum,
      isSend,
      createdAtFrom,
      createdAtTo,
      createdBy
    ],
    async () => {
      const filter = {
        idPurchaseOrderHeader: idPurchaseOrderHeader,
        idOdooDetail: idOdooDetail,
        description: description,
        productQty: productQty,
        priceUnit: priceUnit,
        itemCode: itemCode,
        productUom: productUom,
        productUomQty: productUomQty,
        datePlannedFrom: datePlannedFrom,
        datePlannedTo: datePlannedTo,
        quantityDone: quantityDone,
        taxesName: taxesName,
        region: region,
        brand: brand,
        outlet: outlet,
        isSend: isSend === 'Waiting' ? false : isSend,
        numberGR: numberGR,
        lineNum: lineNum,
        createdAtFrom: createdAtFrom,
        createdAtTo: createdAtTo,
        createdBy: createdBy
      }
      if (idPurchaseOrderHeader) {
        const { data: axiosData } = await services.PODetailGetList(page, pageSize, filter)
        return axiosData
      } else {
        return []
      }
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default usePODetailGetList
