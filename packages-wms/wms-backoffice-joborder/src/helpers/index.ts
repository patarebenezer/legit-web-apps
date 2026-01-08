import numbro from 'numbro'

export const extractData = (params: any): any[] => {
  const { data, yield: yieldValue, expectedQtyBaseUom } = params

  return data
    ? data.map((item: any) => ({
        productCode: item.productCode,
        productName: item.productName,
        masterProductId: item.masterProductId,
        recipeQty: item.recipeQty,
        recipeConversionValue: item.recipeConversionValue,
        reqQty: numbro(item.recipeQty)
          .divide(yieldValue)
          .multiply(Number(expectedQtyBaseUom || 0))
          .value(),
        soh: item.soh,
        uOM: item.unitOfMeasure,
        substitute: item.substitute.map((substituteItem: any) => ({
          productCode: substituteItem.productCode,
          productName: substituteItem.productName,
          masterProductId: substituteItem.masterProductId,
          recipeQty: substituteItem.recipeQty,
          recipeConversionValue: substituteItem.recipeConversionValue,
          reqQty: numbro(substituteItem.recipeQty)
            .divide(yieldValue)
            .multiply(Number(expectedQtyBaseUom || 0))
            .value(),
          soh: substituteItem.soh,
          uOM: substituteItem.unitOfMeasure,
          seq: substituteItem.seq
        }))
      }))
    : []
}
