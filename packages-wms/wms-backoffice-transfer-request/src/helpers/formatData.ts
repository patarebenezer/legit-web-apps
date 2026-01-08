import dayjs from 'dayjs'

export const formatProductList = (data: any) => {
  return data.map((item: any) => ({
    productId: item?.uom ? item?.uom.productId : null,
    productCode: item?.product ? item?.product.productCode : null,
    productName: item?.product ? item?.product.productName : null,
    qty: Number(item?.qty),
    unitOfMeasure: item?.uom ? item?.uom.unitOfMeasureName : null,
    baseUnitOfMeasure: item?.product ? item?.product.baseUOM : null,
    qtyBaseUnitOfMeasure: item?.qtyBaseUnitOfMeasure ? item?.qtyBaseUnitOfMeasure : null,
    conversionValue: item?.uom ? item?.uom.conversionValue : null,
    masterProductId: item?.product ? item?.product.masterProductId : null
  }))
}

export const formatData = (data: any, isGoingToSubmitDraft: boolean) => {
  let destinationMasterWarehouseId = null
  if (isGoingToSubmitDraft) {
    destinationMasterWarehouseId = data.destinationMasterWarehouse.masterWarehouseId
  } else {
    if (!data.originMasterWarehouse) {
      destinationMasterWarehouseId = null
    } else {
      destinationMasterWarehouseId = data.destinationMasterWarehouse.masterWarehouseId
    }
  }
  return {
    deliveryDate: data?.deliveryDate ? dayjs(new Date(data?.deliveryDate)).format('YYYY-MM-DD HH:mm:ss') : null,
    originMasterWarehouseId: data.originMasterWarehouse ? data.originMasterWarehouse.masterWarehouseId : null,
    destinationMasterWarehouseId,
    ...(data.transferRequestCode ? { transferRequestCode: data.transferRequestCode } : {}),
    ...(data.transferRequestId ? { transferRequestId: data.transferRequestId } : {}),
    ...(data.notes ? { notes: data.notes } : {}),
    ...(data.notesBy ? { notesBy: data.notesBy } : {}),
    ...(data.notesDate ? { notesDate: data.notesDate } : {}),
    productList: formatProductList(data.productList)
  }
}
